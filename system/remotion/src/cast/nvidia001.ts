// 001-nvidia cast looks (A3, stage 04, 2026-12-05): draft, until V1 and Franco's visual session (D-43).
// Mirrors videos/001-nvidia/03_cast/cast.json > look. Base style D-30 (cast v2 line); only hair, clothes,
// glasses, body width and head shape vary (D-50). Real people (D-48, D-50): a light resemblance from public, era-correct
// traits (hair, glasses, clothes, head shape), never an exaggerated feature, never a caricature; caption card always.
// Colours avoid Nvidia's brand green and the amber reserved for figures (#ffb627).
import type {HairStyle, Outfit, HeadShape} from '../components/Character';

export type Look = {
  label: string; // era or context shown under the figure
  outfit: Outfit;
  wardrobe: string;
  wardrobeShade: string;
  hair: string;
  hairStyle: HairStyle;
  glasses?: boolean | 'round' | 'rect';
  faceless?: boolean;
  scale?: number; // 1 = adult; a child is smaller
};

export type CastEntry = {
  id: string;
  name: string;
  tier: 'key' | 'tertiary';
  kind: string; // fictional / real person
  bodyW: number; // cast.json look.build.body_w / 0.92
  head: HeadShape; // D-50: each character has its own head shape
  looks: Look[]; // first = main look on the sheet
  note: string;
};

const w = (bw: number) => +(bw / 0.92).toFixed(3);

export const CAST: CastEntry[] = [
  {id: 'CH01', name: 'the engineer', tier: 'key', kind: 'fictional', bodyW: w(0.88), head: {w: 0.94, h: 1.04, square: 2.2, taper: 0.04}, note: 'speaks · 8 lines',
    looks: [{label: '1995–1999', outfit: 'hoodie', wardrobe: '#9c4a2f', wardrobeShade: '#7a3622', hair: '#3b2a20', hairStyle: 'bun', glasses: true}]},
  {id: 'CH02', name: 'the card buyer', tier: 'key', kind: 'fictional', bodyW: w(0.92), head: {w: 0.96, h: 1.0, square: 2, taper: -0.05}, note: 'speaks · 6 lines · ages 1999 → 2017',
    looks: [
      {label: '1999 gamer', outfit: 'hoodie', wardrobe: '#7a2e3a', wardrobeShade: '#5c212b', hair: '#5a3b22', hairStyle: 'side'},
      {label: '2008 laptop', outfit: 'jacket', wardrobe: '#4f6475', wardrobeShade: '#3c4d5a', hair: '#5a3b22', hairStyle: 'side'},
      {label: '2017 miner', outfit: 'hoodie', wardrobe: '#3a3a40', wardrobeShade: '#2a2a2f', hair: '#4e3420', hairStyle: 'long'}]},
  {id: 'CH03', name: 'the customer', tier: 'tertiary', kind: 'fictional', bodyW: w(1.04), head: {w: 1.1, h: 0.94, square: 2.6, taper: -0.08}, note: 'speaks · 5 lines (1995–1999); 2026 faceless',
    looks: [
      {label: '1995–1999', outfit: 'jacket', wardrobe: '#4a3a2e', wardrobeShade: '#382b22', hair: '#9a948a', hairStyle: 'bald'},
      {label: '2026, faceless', outfit: 'jacket', wardrobe: '#4a3a2e', wardrobeShade: '#382b22', hair: '#bdb6aa', hairStyle: 'bald', faceless: true}]},
  {id: 'CH04', name: 'the export official', tier: 'tertiary', kind: 'fictional', bodyW: w(0.9), head: {w: 0.9, h: 1.08, square: 2.2, taper: 0.06}, note: 'speaks · 2 lines',
    looks: [{label: '2022', outfit: 'jacket', wardrobe: '#2f3440', wardrobeShade: '#232731', hair: '#4a4a4a', hairStyle: 'long'}]},
  {id: 'CH05', name: 'Jensen Huang', tier: 'key', kind: 'real person · own words only', bodyW: w(0.92), head: {w: 1.06, h: 0.98, square: 2.9, taper: 0.03}, note: '4 quoted lines · caption card · light resemblance (D-50) · voice never his',
    looks: [
      {label: '2024–26', outfit: 'leather', wardrobe: '#1c1c1e', wardrobeShade: '#111113', hair: '#b9b9b9', hairStyle: 'swept', glasses: 'rect'},
      {label: '1993–99', outfit: 'jacket', wardrobe: '#5a5a60', wardrobeShade: '#46464b', hair: '#1e1e1e', hairStyle: 'swept'},
      {label: 'as a boy (S02)', outfit: 'hoodie', wardrobe: '#77777d', wardrobeShade: '#5e5e63', hair: '#1e1e1e', hairStyle: 'side', scale: 0.72}]},
  {id: 'CH06', name: 'Chris Malachowsky', tier: 'tertiary', kind: 'real person · silent', bodyW: w(0.98), head: {w: 1.04, h: 1.0, square: 2.4, taper: -0.06}, note: 'silent · caption card',
    looks: [{label: '1993', outfit: 'jacket', wardrobe: '#33415c', wardrobeShade: '#263147', hair: '#5a4632', hairStyle: 'side'}]},
  {id: 'CH07', name: 'Curtis Priem', tier: 'tertiary', kind: 'real person · silent', bodyW: w(0.9), head: {w: 0.9, h: 1.06, square: 2, taper: 0.09}, note: 'silent · caption card',
    looks: [{label: '1993', outfit: 'jacket', wardrobe: '#5e4a34', wardrobeShade: '#4a3a28', hair: '#8a6a44', hairStyle: 'short', glasses: true}]},
  {id: 'CH08', name: 'Shoichiro Irimajiri', tier: 'key', kind: 'real person · silent', bodyW: w(0.94), head: {w: 0.98, h: 1.05, square: 2.3, taper: 0}, note: 'silent · caption card, no title',
    looks: [
      {label: 'Sega meeting', outfit: 'jacket', wardrobe: '#3c3f45', wardrobeShade: '#2d3035', hair: '#6e6e6e', hairStyle: 'side'},
      {label: 'Tokyo 2026', outfit: 'jacket', wardrobe: '#3c3f45', wardrobeShade: '#2d3035', hair: '#c8c8c8', hairStyle: 'side'}]},
  {id: 'CH09', name: 'Alex Krizhevsky', tier: 'tertiary', kind: 'real person · silent', bodyW: w(0.9), head: {w: 0.92, h: 1.06, square: 2.2, taper: 0.02}, note: 'silent · caption card',
    looks: [{label: '2012', outfit: 'hoodie', wardrobe: '#2c3e63', wardrobeShade: '#1f2d4a', hair: '#2e2620', hairStyle: 'side'}]},
  {id: 'CH10', name: 'Ilya Sutskever', tier: 'tertiary', kind: 'real person · silent', bodyW: w(0.9), head: {w: 1.0, h: 0.97, square: 2, taper: -0.03}, note: 'silent · caption card',
    looks: [{label: '2012', outfit: 'hoodie', wardrobe: '#6a2b36', wardrobeShade: '#521f29', hair: '#2a2420', hairStyle: 'short'}]},
  {id: 'CH11', name: 'the colleague', tier: 'tertiary', kind: 'fictional', bodyW: w(1.0), head: {w: 1.08, h: 0.96, square: 3.1, taper: 0}, note: 'speaks · 7 lines · 1996 and 2022',
    looks: [
      {label: '1996', outfit: 'jacket', wardrobe: '#3d4a5c', wardrobeShade: '#2f3a49', hair: '#a07c48', hairStyle: 'side'},
      {label: '2022', outfit: 'jacket', wardrobe: '#3d4a5c', wardrobeShade: '#2f3a49', hair: '#a3a3a3', hairStyle: 'side'}]},
  {id: 'CH17', name: 'the shop clerk', tier: 'tertiary', kind: 'fictional', bodyW: w(0.9), head: {w: 0.96, h: 1.02, square: 2, taper: 0.05}, note: 'speaks · 5 lines · 1999 → 2017',
    looks: [
      {label: '1999–2008', outfit: 'hoodie', wardrobe: '#2f4f7a', wardrobeShade: '#243d5e', hair: '#7a3220', hairStyle: 'long'},
      {label: '2017', outfit: 'hoodie', wardrobe: '#2f4f7a', wardrobeShade: '#243d5e', hair: '#7a3220', hairStyle: 'short'}]},
];

// Extras (CH12–CH16): one shared sheet; CH15 executives and CH16 commissioners are faceless (D-48).
export const EXTRAS: Look[] = [
  {label: 'CH12 diner', outfit: 'jacket', wardrobe: '#6b5a4a', wardrobeShade: '#55473a', hair: '#3a2e26', hairStyle: 'short'},
  {label: 'CH12 schoolboy', outfit: 'hoodie', wardrobe: '#5e6670', wardrobeShade: '#4a5059', hair: '#4a3a2a', hairStyle: 'side', scale: 0.72},
  {label: 'CH13 staff', outfit: 'hoodie', wardrobe: '#5a6a72', wardrobeShade: '#47555c', hair: '#6a5038', hairStyle: 'bun'},
  {label: 'CH14 audience', outfit: 'jacket', wardrobe: '#4c4c58', wardrobeShade: '#3c3c46', hair: '#2a2a2a', hairStyle: 'short'},
  {label: 'CH15 executive, faceless', outfit: 'jacket', wardrobe: '#2e2e34', wardrobeShade: '#222227', hair: '#5a5a5a', hairStyle: 'short', faceless: true},
  {label: 'CH16 commissioner, faceless', outfit: 'jacket', wardrobe: '#38404a', wardrobeShade: '#2b323a', hair: '#7a7a7a', hairStyle: 'bald', faceless: true},
];
