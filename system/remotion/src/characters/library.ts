// Named poses and expressions: the vocabulary block C and D use ("CEO: crossed + smug").
import {Expr, ExprName, Pose, PoseName} from './types';

export const POSES: Record<PoseName, Pose> = {
  wide: {L: {a: 82, b: 22, hand: 'open'}, R: {a: 82, b: 22, hand: 'open'}},
  stop: {L: {a: 22, b: -12, hand: 'fist'}, R: {a: 84, b: 4, hand: 'open', over: true}},
  idea: {L: {a: 22, b: -12, hand: 'fist'}, R: {a: 96, b: 78, hand: 'point', over: true}},
  idle: {L: {a: 22, b: -12, hand: 'fist'}, R: {a: 22, b: -12, hand: 'fist'}},
  point: {L: {a: 22, b: -12, hand: 'fist'}, R: {a: 100, b: 8, hand: 'point'}},
  present: {L: {a: 22, b: -12, hand: 'fist'}, R: {a: 55, b: 50, hand: 'open'}},
  wave: {L: {a: 22, b: -12, hand: 'fist'}, R: {a: 95, b: 58, hand: 'open', over: true}},
  shrug: {L: {a: 70, b: 80, hand: 'open'}, R: {a: 70, b: 80, hand: 'open'}, lean: 0},
  cheer: {L: {a: 100, b: 55, hand: 'fist', over: true}, R: {a: 100, b: 55, hand: 'fist', over: true}},
  think: {L: {a: 20, b: -110, hand: 'fist'}, R: {a: 10, b: -150, hand: 'fist', over: true}},
  hips: {L: {a: 45, b: -90, hand: 'fist'}, R: {a: 45, b: -90, hand: 'fist'}},
  crossed: {L: {a: 0, b: 0, hand: 'none'}, R: {a: 0, b: 0, hand: 'none'}, crossed: true},
  hold: {L: {a: 22, b: -12, hand: 'fist'}, R: {a: 20, b: -110, hand: 'fist', over: true}},
  explain: {L: {a: 30, b: 70, hand: 'open'}, R: {a: 60, b: 60, hand: 'point'}},
  facepalm: {L: {a: 22, b: -12, hand: 'fist'}, R: {a: 160, b: 76, hand: 'open', over: true}},
  // session 15: two-hand actions (animated by actions.ts) and body positions
  type: {L: {a: 18, b: -78, hand: 'fist'}, R: {a: 18, b: -78, hand: 'fist'}},
  sign: {L: {a: 14, b: -72, hand: 'open'}, R: {a: 22, b: -74, hand: 'fist'}},
  count: {L: {a: 8, b: -122, hand: 'fist'}, R: {a: 18, b: -104, hand: 'fist'}},
  shake: {L: {a: 22, b: -12, hand: 'fist'}, R: {a: 72, b: -8, hand: 'fist'}},
  lectern: {L: {a: 20, b: -62, hand: 'open'}, R: {a: 20, b: -62, hand: 'open'}},
  run: {L: {a: 30, b: -95, hand: 'fist'}, R: {a: 30, b: -95, hand: 'fist'}},
};

export const EXPRS: Record<ExprName, Expr> = {
  neutral: {eyes: 'open', brows: 'neutral', mouth: 'line'},
  happy: {eyes: 'open', brows: 'raised', mouth: 'smile'},
  laugh: {eyes: 'happy', brows: 'raised', mouth: 'grin'},
  smug: {eyes: 'smug', brows: 'skeptic', mouth: 'smirk'},
  blase: {eyes: 'lid', brows: 'neutral', mouth: 'smirk'},
  skeptic: {eyes: 'lid', brows: 'skeptic', mouth: 'line'},
  worried: {eyes: 'worried', brows: 'worried', mouth: 'wavy'},
  angry: {eyes: 'squint', brows: 'angry', mouth: 'frown'},
  surprised: {eyes: 'wide', brows: 'raised', mouth: 'o'},
  sad: {eyes: 'open', brows: 'worried', mouth: 'frown'},
  suspicious: {eyes: 'squint', brows: 'skeptic', mouth: 'frown'},
  shout: {eyes: 'squint', brows: 'angry', mouth: 'shout'},
  greedy: {eyes: 'dollar', brows: 'raised', mouth: 'grin'},
};
export const resolvePose = (p?: PoseName | Pose): Pose => (typeof p === 'string' ? POSES[p] : p) ?? POSES.idle;
export const resolveExpr = (e?: ExprName | Expr): Expr => (typeof e === 'string' ? EXPRS[e] : e) ?? EXPRS.neutral;
