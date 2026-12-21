// Channel palette v2 (D-112, 2026-12-21) — PROVISIONAL until Franco OKs it on the character sheet.
// Change the colours here only: characters (look 'ink'), sheets and demos read them from this file.
export const PALETTE_V2 = {
  cream: '#F4EEDD', // paper / background
  navy: '#1F2A44',
  teal: '#4FA3A5',
  ink: '#1A1A1A',
  green: '#3FAE49', // money
  red: '#E0412F', // alert
} as const;

// Swatches clothes are mapped to in look 'ink' (the six above + tints and neutrals derived from them)
export const PALETTE_V2_SWATCHES: string[] = [
  PALETTE_V2.navy, PALETTE_V2.teal, PALETTE_V2.green, PALETTE_V2.red, PALETTE_V2.cream,
  '#9FD0CF', // light teal
  '#A8DCA0', // light green
  '#F29B8C', // light red
  '#3B4A6B', // mid navy
  '#FBF8F0', // white paper
  '#8A8F98', // grey
  '#3A3F4A', // charcoal
];

// Ink rendering parameters (look.tsx)
export const INK_LOOK = {
  brows: 1.35, // brows heavier than v1 (very expressive)
  line: 0.85, // stroke weight vs the sticker look (clean pen line, a little thinner)
  wobble: 0, // Franco 2026-12-21: lines sharp, never wobbly ("bien nette, pas tremblant"); keep 0
  wobbleFreq: 0.035,
  streak: 0.2, // marker-stroke darkness on fills (0 = none)
  streakFreq: '0.004 0.05', // long thin strokes
};
