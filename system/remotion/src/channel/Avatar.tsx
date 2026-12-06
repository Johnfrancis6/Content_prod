// Channel profile picture (Franco, 2026-12-06): a young "nerdy student", black hair with a
// cowlick, round glasses (one lens hidden by a reflection with a small dime, the other clear),
// holding the dime up and looking at it (Franco v3: both lenses normal, the arm a thin black twig, small hand), smiling and curious, tweed jacket, shirt and tie, body at the charter's proportions,
// one strand of hair (Franco v2, 2026-12-06); white background (Franco v4, 2026-12-06).
// Drawn in the cast's grammar (D-30, D-41): black #141414 clean line, white face, dot eyes,
// expressive brows. 800x800, read in a 98 px circle: everything sits inside the circle.
import React from 'react';
import {AbsoluteFill} from 'remotion';

const AMBER = '#ffb627';
const INK = '#141414';
const W = 11; // main line
const D = 7; // detail line

export type AvatarProps = {variant: 'full' | 'circle'};
export const AVATAR_DEFAULT: AvatarProps = {variant: 'full'};

export const AvatarArt: React.FC<{bg?: boolean}> = ({bg = true}) => {
  const cx = 425, cy = 390; // head centre
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <defs>
        <radialGradient id="lamp" cx="52%" cy="40%" r="62%">
          <stop offset="0" stopColor={AMBER} stopOpacity={0.75} />
          <stop offset="0.5" stopColor="#6b4413" stopOpacity={0.55} />
          <stop offset="1" stopColor="#120e0b" />
        </radialGradient>
        <clipPath id="head"><ellipse cx={cx} cy={cy} rx={168} ry={162} /></clipPath>
      </defs>
      {bg && <rect width={800} height={800} fill="#ffffff" />}

      {/* body at the charter's proportions (cast v2: body width 0.92 x head width = 309 px):
          tweed jacket, white shirt collar, burgundy tie, like a university student */}
      <path d="M 272 800 C 268 670, 300 596, 425 590 C 550 596, 582 670, 578 800 Z" fill="#6b5240" stroke={INK} strokeWidth={W} />
      <path d="M 372 594 L 425 700 L 478 594 Z" fill="#ffffff" stroke={INK} strokeWidth={D} />
      <path d="M 372 594 L 398 640 L 425 612 L 452 640 L 478 594" fill="#ffffff" stroke={INK} strokeWidth={D} />
      <path d="M 413 618 L 437 618 L 432 640 L 446 720 L 425 748 L 404 720 L 418 640 Z" fill="#7a2230" stroke={INK} strokeWidth={D} />
      <path d="M 340 600 L 425 760 L 372 800 M 510 600 L 425 760 L 478 800" fill="none" stroke={INK} strokeWidth={D} />
      <path d="M 345 602 L 392 690 L 360 700 Z M 505 602 L 458 690 L 490 700 Z" fill="#5a4334" stroke={INK} strokeWidth={D - 2} />

      {/* neck */}
      <path d="M 398 540 L 398 592 Q 425 602 452 592 L 452 540" fill="#ffffff" stroke={INK} strokeWidth={D} />

      {/* head */}
      <ellipse cx={cx} cy={cy} rx={168} ry={162} fill="#ffffff" stroke={INK} strokeWidth={W} />
      <g clipPath="url(#head)">
        <path d="M 270 420 C 285 520, 380 560, 470 552 C 360 560, 280 500, 270 420 Z" fill="#d8d8d8" />
        {/* hair: black cap with a side part */}
        <path d="M 250 380 C 240 250, 330 205, 430 210 C 540 212, 610 270, 600 365 C 560 330, 520 300, 470 292 C 440 318, 380 330, 330 322 C 300 335, 270 355, 250 380 Z" fill="#151515" />
      </g>
      <ellipse cx={cx} cy={cy} rx={168} ry={162} fill="none" stroke={INK} strokeWidth={W} />
      {/* a single strand of hair, thin as a twig */}
      <path d="M 452 222 C 446 196, 452 176, 470 166 C 484 158, 498 164, 500 176" stroke={INK} strokeWidth={6} fill="none" />
      {/* ears */}
      <path d="M 594 395 C 625 385, 632 440, 596 445" fill="#ffffff" stroke={INK} strokeWidth={D} />

      {/* both eyes, looking at the dime held up on his right (viewer's left) */}
      <ellipse cx={330} cy={398} rx={11} ry={17} fill={INK} />
      <circle cx={333} cy={390} r={4} fill="#fff" />
      <ellipse cx={464} cy={398} rx={11} ry={17} fill={INK} />
      <circle cx={467} cy={390} r={4} fill="#fff" />
      {/* brows: raised, curious */}
      <path d="M 318 340 Q 352 318 390 334" stroke={INK} strokeWidth={W} fill="none" />
      <path d="M 458 334 Q 494 320 530 338" stroke={INK} strokeWidth={W} fill="none" />

      {/* glasses: round, bridge */}
      <circle cx={358} cy={410} r={50} fill="none" stroke={INK} strokeWidth={D + 1} />
      <circle cx={492} cy={410} r={50} fill="none" stroke={INK} strokeWidth={D + 1} />
      <path d="M 408 404 Q 425 392 442 404" stroke={INK} strokeWidth={D} fill="none" />
      <path d="M 308 400 L 262 388 M 542 400 L 594 392" stroke={INK} strokeWidth={D} fill="none" />

      {/* mouth: a curious smile */}
      <path d="M 382 482 Q 428 530 476 478" stroke={INK} strokeWidth={D + 1} fill="none" />
      <path d="M 376 476 Q 382 482 388 488 M 470 472 Q 476 478 482 484" stroke={INK} strokeWidth={D - 2} fill="none" />
      {/* his right arm: a thin black twig from the shoulder up to the hand */}
      <path d="M 300 640 C 250 610, 222 560, 214 500 C 210 470, 206 445, 200 418" stroke={INK} strokeWidth={9} fill="none" />
      <path d="M 232 586 l -16 -6 M 212 488 l 12 -10" stroke={INK} strokeWidth={5} fill="none" />
      {/* the dime, held up and looked at */}
      <g transform="rotate(-8 190 330)">
        <circle cx={190} cy={330} r={72} fill={AMBER} stroke={INK} strokeWidth={W} />
        <circle cx={190} cy={330} r={54} fill="none" stroke={INK} strokeWidth={3} opacity={0.55} />
        <circle cx={190} cy={330} r={64} fill="none" stroke="#d9961a" strokeWidth={6} strokeDasharray="3 5" />
        <path d="M 166 312 Q 190 296 214 312 M 162 350 Q 190 366 218 350" stroke="#b5760f" strokeWidth={6} fill="none" />
        <path d="M 150 300 Q 162 276 186 268" stroke="#fff3c4" strokeWidth={9} fill="none" />
      </g>
      {/* a small, thin hand pinching the dime from below */}
      <path d="M 186 398 C 180 410, 186 428, 202 430 C 216 431, 222 418, 218 404 L 214 394 M 186 398 L 182 388" fill="#ffffff" stroke={INK} strokeWidth={6} />
      <path d="M 206 396 L 210 382" stroke={INK} strokeWidth={6} fill="none" />
    </g>
  );
};

export const Avatar: React.FC<AvatarProps> = ({variant}) => (
  <AbsoluteFill style={{background: variant === 'circle' ? 'transparent' : '#ffffff'}}>
    <svg viewBox="0 0 800 800" width={800} height={800}>
      {variant === 'circle' ? (
        <g>
          <defs><clipPath id="disc"><circle cx={400} cy={400} r={400} /></clipPath></defs>
          <g clipPath="url(#disc)"><AvatarArt /></g>
        </g>
      ) : <AvatarArt />}
    </svg>
  </AbsoluteFill>
);

// Video watermark (Franco, 2026-12-06): head and dime only, tight crop, white disc, transparent
// corners; square >= 150 px and < 1 MB (YouTube help 10456525, read 2026-12-06).
export const Watermark: React.FC = () => (
  <AbsoluteFill style={{background: 'transparent'}}>
    <svg viewBox="95 120 560 560" width={300} height={300}>
      <defs><clipPath id="wdisc"><circle cx={375} cy={400} r={280} /></clipPath></defs>
      <circle cx={375} cy={400} r={278} fill="#ffffff" stroke="#141414" strokeWidth={12} />
      <g clipPath="url(#wdisc)"><AvatarArt bg={false} /></g>
      <circle cx={375} cy={400} r={278} fill="none" stroke="#141414" strokeWidth={12} />
    </svg>
  </AbsoluteFill>
);
