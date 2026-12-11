// 002-anthropic cast looks (A3, stage 04, block B session 6, 2026-12-11). Mirrors videos/002-anthropic/03_cast/cast.json > look.
// Descriptions OK'd by Franco for CH20, CH21, CH22 (N0132); CH41, CH43, CH44 described in session 6, waiting for his OK.
// Base style D-30; only hair, clothes, glasses, body width and head shape vary (D-50). Real people: light resemblance from
// public traits (hair, glasses, clothes), never a caricature, caption card always (D-48, D-50).
// Colours avoid Anthropic's brand clay/orange, the figure colour #3f6dff and the amber reserved for figures (#ffb627).
import type {CastEntry} from './nvidia001';

const w = (bw: number) => +(bw / 0.92).toFixed(3);

export const CAST002: CastEntry[] = [
  {id: 'CH20', name: 'Dario Amodei', tier: 'key', kind: 'real person · own words only', bodyW: w(0.9), head: {w: 0.96, h: 1.04, square: 2.2, taper: 0.04},
    note: 'quoted lines only · caption card · light resemblance (D-50) · voice never his (dario_voice, N0113)',
    looks: [
      {label: 'adult 2016–2026', outfit: 'jacket', wardrobe: '#2f3a4f', wardrobeShade: '#232b3b', hair: '#6b4528', hairStyle: 'curly', glasses: 'round'},
      {label: 'Princeton 2006', outfit: 'hoodie', wardrobe: '#5b6b5a', wardrobeShade: '#475446', hair: '#6b4528', hairStyle: 'curly', glasses: 'round'},
      {label: 'teen 1990s', outfit: 'hoodie', wardrobe: '#6d5a7a', wardrobeShade: '#55465f', hair: '#6b4528', hairStyle: 'curly', glasses: 'round', scale: 0.86},
      {label: 'boy 1990s', outfit: 'hoodie', wardrobe: '#7a6a52', wardrobeShade: '#5f523f', hair: '#6b4528', hairStyle: 'curly', scale: 0.72}]},
  {id: 'CH21', name: 'Daniela Amodei', tier: 'tertiary', kind: 'real person · silent', bodyW: w(0.86), head: {w: 0.92, h: 1.04, square: 2.1, taper: 0.02},
    note: 'silent · caption card · light resemblance (D-50)',
    looks: [{label: '2020–2021', outfit: 'jacket', wardrobe: '#1f4a3a', wardrobeShade: '#17382c', hair: '#2a1e18', hairStyle: 'long'}]},
  {id: 'CH22', name: 'Boris Cherny', tier: 'tertiary', kind: 'real person · silent', bodyW: w(0.9), head: {w: 0.94, h: 1.06, square: 2.3, taper: 0.03},
    note: 'silent · caption card · his words read by the narrator · laptop prop in scenes',
    looks: [{label: '2024–2025', outfit: 'hoodie', wardrobe: '#3d4652', wardrobeShade: '#2e353e', hair: '#2b2622', hairStyle: 'short'}]},
  {id: 'CH41', name: 'the colleague at the party', tier: 'tertiary', kind: 'fictional', bodyW: w(0.96), head: {w: 1.02, h: 0.98, square: 2.5, taper: -0.04},
    note: 'speaks · 1 line (FS2) · replaces any real person',
    looks: [{label: 'party 2020', outfit: 'jacket', wardrobe: '#8fb3d6', wardrobeShade: '#7196b9', hair: '#b89a62', hairStyle: 'short'}]},
  {id: 'CH43', name: 'the teenager', tier: 'tertiary', kind: 'fictional', bodyW: w(0.84), head: {w: 0.94, h: 1.0, square: 2, taper: 0},
    note: 'speaks · 1 line (FS3)',
    looks: [{label: '2025', outfit: 'hoodie', wardrobe: '#8e7cc3', wardrobeShade: '#7262a3', hair: '#2b211c', hairStyle: 'bun', scale: 0.9}]},
  {id: 'CH44', name: 'the small-business boss', tier: 'tertiary', kind: 'fictional', bodyW: w(0.92), head: {w: 0.98, h: 1.02, square: 2.4, taper: -0.02},
    note: 'speaks · 1 line (FS4) · directs drawn robots (a metaphor, flagged)',
    looks: [{label: '2026', outfit: 'jacket', wardrobe: '#8a6a3a', wardrobeShade: '#6d532c', hair: '#a8452a', hairStyle: 'side'}]},
];

// Extras (CH30, CH31, CH40): one shared sheet (session 8, 2026-12-11; descriptions OK'd by Franco, N0132 and N0153).
// CH30 co-founders: flat dark silhouettes, no faces, no caption (D-48). CH31 staff: dark suits, dot eyes, no logos.
export const EXTRAS002: {id: string; label: string; outfit: 'jacket' | 'hoodie'; wardrobe: string; wardrobeShade: string; hair: string;
  hairStyle: 'side' | 'bun' | 'long' | 'short' | 'bald' | 'swept' | 'curly'; glasses?: 'round' | 'rect'; faceless?: boolean; silhouette?: string; scale?: number}[] = [
  {id: 'CH30', label: 'CH30 co-founder A', outfit: 'jacket', wardrobe: '#2b2b30', wardrobeShade: '#222226', hair: '#2b2b30', hairStyle: 'curly', faceless: true, silhouette: '#3a3a42', scale: 1},
  {id: 'CH30', label: 'CH30 co-founder B', outfit: 'hoodie', wardrobe: '#2b2b30', wardrobeShade: '#222226', hair: '#2b2b30', hairStyle: 'long', faceless: true, silhouette: '#3a3a42', scale: 0.94},
  {id: 'CH30', label: 'CH30 co-founder C', outfit: 'jacket', wardrobe: '#2b2b30', wardrobeShade: '#222226', hair: '#2b2b30', hairStyle: 'short', faceless: true, silhouette: '#3a3a42', scale: 1.06},
  {id: 'CH30', label: 'CH30 co-founder D', outfit: 'hoodie', wardrobe: '#2b2b30', wardrobeShade: '#222226', hair: '#2b2b30', hairStyle: 'swept', faceless: true, silhouette: '#3a3a42', scale: 0.98},
  {id: 'CH30', label: 'CH30 co-founder E', outfit: 'jacket', wardrobe: '#2b2b30', wardrobeShade: '#222226', hair: '#2b2b30', hairStyle: 'bald', faceless: true, silhouette: '#3a3a42', scale: 1.02},
  {id: 'CH31', label: 'CH31 floor staff', outfit: 'jacket', wardrobe: '#33384a', wardrobeShade: '#272b39', hair: '#3a2e26', hairStyle: 'short'},
  {id: 'CH31', label: 'CH31 desk staff', outfit: 'jacket', wardrobe: '#3a3a40', wardrobeShade: '#2c2c31', hair: '#5a4632', hairStyle: 'bun'},
  {id: 'CH40', label: 'CH40 teacher 1990s', outfit: 'jacket', wardrobe: '#8a6f5a', wardrobeShade: '#6f5847', hair: '#a7a39c', hairStyle: 'side', glasses: 'round'},
];
