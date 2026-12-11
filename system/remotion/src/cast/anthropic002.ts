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
