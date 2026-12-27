// Data that describes one character (lives in system/remotion/src/characters/characters.json) and one moment of acting.
export type HeadShape = 'round' | 'long' | 'wide';
export type HairStyle = 'spiky' | 'ponytail' | 'slick' | 'bald' | 'curly' | 'bob' | 'swept' | 'short' | 'bun' | 'buzz' | 'sidepart' | 'swoop' | 'tousled' | 'receding' | 'long' | 'crop' | 'pixie' | 'curtains';
export type OutfitKind = 'suit' | 'hoodie' | 'tee' | 'trench' | 'dress' | 'tux' | 'gown';
export type EyeKind = 'open' | 'lid' | 'smug' | 'happy' | 'worried' | 'squint' | 'wide' | 'closed' | 'dollar';
export type BrowKind = 'neutral' | 'raised' | 'worried' | 'angry' | 'skeptic' | 'flat' | 'none';
export type MouthKind = 'line' | 'smirk' | 'smile' | 'grin' | 'frown' | 'wavy' | 'o' | 'talk' | 'shout';
export type HandKind = 'fist' | 'point' | 'open' | 'thumb' | 'none';
export type PropName = 'cocktail' | 'laptop' | 'cheque' | 'mug' | 'notepad' | 'pen' | 'phone' | 'mic' | 'briefcase' | 'paper' | 'banknotes' | 'note' | 'soda';

export type CharacterDef = {
  id: string;
  name: string; // shown on sheets, never in the video unless a name card is asked for
  role: string; // founder, ceo, investor, engineer, journalist, extra, real…
  real_person?: boolean;
  description: string; // in English, what Franco approved
  skin: string;
  head: HeadShape;
  hair: {style: HairStyle; color: string};
  beard?: 'full' | 'stubble' | 'moustache';
  glasses?: 'round' | 'square' | 'thick'; // thick: heavy black frame
  brows?: {weight?: number; color?: string}; // thick, straight brows for some people
  outfit: {kind: OutfitKind; color: string; shirt?: string; tie?: string; detail?: 'chip' | 'badge' | 'pocket'};
  build?: {belly?: number}; // 0…1, rounder lower body (Buffett 0.6)
  accent?: string; // small accessory colour (hair tie, badge)
  default_expr?: ExprName;
  default_prop?: PropName;
  // the character's voice, kept for every video it appears in (null until its first speaking video sets it)
  voice?: {ref_clip: string; drive: string; engine: string; licence_id: string; first_video: string} | null;
  base_version?: string;
  // D-112 look 'ink' (base v2): palette colours chosen by hand; anything left out is mapped to the nearest swatch
  ink?: {color?: string; shirt?: string; tie?: string; accent?: string};
  browScale?: number; // set by the look (ink: heavier brows), not in characters.json
  // era / outfit variants of the same character ("2002", "evening"): partial overrides, merged by byId(id, variant)
  logo?: 'openai' | 'nvidia' | 'meta' | 'anthropic' | 'amazon' | 'oracle' | 'amd' | 'google' | 'microsoft' | 'intel' | 'nikon' | 'canon' | 'asml' | 'zeiss'; // D-118: company, logo in place of the face (company.tsx)
  badge?: boolean; // wears a name badge although not a real person (007: false name)
  plain?: 'light' | 'dim'; // D-117: anonymous person, black and white (plain.tsx); dim = background crowd
  variants?: Record<string, Partial<Omit<CharacterDef, 'variants' | 'id'>>>;
};
export type View = 'front' | 'profile' | 'back'; // profile faces +x (flip to face left)

export type ArmPose = {a: number; b: number; hand?: HandKind; behind?: boolean; over?: boolean}; // over: drawn in front of the head (hand at the face); a: upper arm from straight down, outward +; b: elbow bend
export type Pose = {L: ArmPose; R: ArmPose; crossed?: boolean; lean?: number};
export type Expr = {eyes: EyeKind; brows: BrowKind; mouth: MouthKind};
export type PoseName = 'wide' | 'stop' | 'idea' | 'idle' | 'point' | 'present' | 'wave' | 'shrug' | 'cheer' | 'think' | 'hips' | 'crossed' | 'hold' | 'explain' | 'facepalm' | 'type' | 'sign' | 'count' | 'shake' | 'lectern' | 'run';
export type ExprName = 'neutral' | 'happy' | 'laugh' | 'smug' | 'blase' | 'skeptic' | 'worried' | 'angry' | 'surprised' | 'sad' | 'suspicious' | 'shout' | 'greedy';
