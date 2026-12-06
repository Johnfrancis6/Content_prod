// Channel profile picture (Franco, 2026-12-06): a young "nerdy student", black hair with a
// cowlick, round glasses (one lens hidden by a reflection with a small dime, the other clear),
// right hand scratching his head, smiling and curious, tweed jacket, shirt and tie, body at the charter's proportions,
// one strand of hair (Franco v2, 2026-12-06), Lamp palette (dark + amber).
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

export const AvatarArt: React.FC = () => {
  const cx = 425, cy = 390; // head centre
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <defs>
        <radialGradient id="lamp" cx="52%" cy="40%" r="62%">
          <stop offset="0" stopColor={AMBER} stopOpacity={0.75} />
          <stop offset="0.5" stopColor="#6b4413" stopOpacity={0.55} />
          <stop offset="1" stopColor="#120e0b" />
        </radialGradient>
        <clipPath id="lensR"><circle cx={492} cy={410} r={50} /></clipPath>
        <clipPath id="head"><ellipse cx={cx} cy={cy} rx={168} ry={162} /></clipPath>
      </defs>
      <rect width={800} height={800} fill="#120e0b" />
      <rect width={800} height={800} fill="url(#lamp)" />

      {/* body at the charter's proportions (cast v2: body width 0.92 x head width = 309 px):
          tweed jacket, white shirt collar, burgundy tie, like a university student */}
      <path d="M 272 800 C 268 670, 300 596, 425 590 C 550 596, 582 670, 578 800 Z" fill="#6b5240" stroke={INK} strokeWidth={W} />
      <path d="M 372 594 L 425 700 L 478 594 Z" fill="#ffffff" stroke={INK} strokeWidth={D} />
      <path d="M 372 594 L 398 640 L 425 612 L 452 640 L 478 594" fill="#ffffff" stroke={INK} strokeWidth={D} />
      <path d="M 413 618 L 437 618 L 432 640 L 446 720 L 425 748 L 404 720 L 418 640 Z" fill="#7a2230" stroke={INK} strokeWidth={D} />
      <path d="M 340 600 L 425 760 L 372 800 M 510 600 L 425 760 L 478 800" fill="none" stroke={INK} strokeWidth={D} />
      <path d="M 345 602 L 392 690 L 360 700 Z M 505 602 L 458 690 L 490 700 Z" fill="#5a4334" stroke={INK} strokeWidth={D - 2} />

      {/* raised right arm (his right = viewer's left): jacket sleeve, shirt cuff */}
      <path d="M 300 650 C 245 615, 205 545, 192 472 L 250 458 C 258 520, 280 565, 318 600 Z" fill="#6b5240" stroke={INK} strokeWidth={W} />
      <path d="M 190 476 C 188 420, 198 372, 214 336 L 268 350 C 258 384, 252 425, 250 464 Z" fill="#6b5240" stroke={INK} strokeWidth={W} />
      <path d="M 214 336 L 268 350 L 272 328 L 220 314 Z" fill="#ffffff" stroke={INK} strokeWidth={D} />
      <path d="M 192 472 L 250 458" stroke={INK} strokeWidth={D} />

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

      {/* the hand scratching the top-left of the head (fingers bent over the hair) */}
      <g transform="rotate(-25 255 300)">
        <path d="M 205 320 C 195 280, 215 250, 250 245 C 270 225, 300 228, 305 248 C 322 240, 340 252, 334 272 C 350 275, 352 300, 332 308 C 320 330, 280 345, 245 340 C 225 340, 210 335, 205 320 Z" fill="#ffffff" stroke={INK} strokeWidth={W} />
        <path d="M 262 252 C 268 270, 268 285, 262 298 M 300 252 C 305 268, 305 284, 298 298 M 326 278 C 322 290, 316 298, 306 304" stroke={INK} strokeWidth={D - 1} fill="none" />
      </g>
      {/* scratch marks */}
      <path d="M 300 180 l 14 -26 M 330 190 l 22 -22 M 268 182 l 4 -28" stroke={INK} strokeWidth={D - 1} />

      {/* eye behind the clear lens (his left = viewer's left lens is the clear one) */}
      <ellipse cx={358} cy={414} rx={11} ry={17} fill={INK} />
      <circle cx={362} cy={406} r={4} fill="#fff" />

      {/* brows: puzzled, one raised high over the clear lens, the other low and flat */}
      <path d="M 320 338 Q 352 312 392 330" stroke={INK} strokeWidth={W} fill="none" />
      <path d="M 458 352 Q 492 350 528 360" stroke={INK} strokeWidth={W} fill="none" />

      {/* glasses: round, bridge */}
      <circle cx={358} cy={410} r={50} fill="none" stroke={INK} strokeWidth={D + 1} />
      {/* the reflection: hides the other eye, a small dime in the glare */}
      <g clipPath="url(#lensR)">
        <circle cx={492} cy={410} r={50} fill={AMBER} />
        <circle cx={492} cy={410} r={38} fill="none" stroke={INK} strokeWidth={3} opacity={0.55} />
        <circle cx={492} cy={410} r={46} fill="none" stroke="#d9961a" strokeWidth={6} strokeDasharray="3 5" />
        <path d="M 474 396 Q 492 384 510 396 M 470 424 Q 492 436 514 424" stroke="#b5760f" strokeWidth={5} fill="none" />
        <path d="M 448 436 L 486 360 L 506 360 L 466 448 Z" fill="#ffffff" opacity={0.75} />
        <path d="M 500 462 L 530 404 L 538 412 L 512 464 Z" fill="#ffffff" opacity={0.6} />
      </g>
      <circle cx={492} cy={410} r={50} fill="none" stroke={INK} strokeWidth={D + 1} />
      <path d="M 408 404 Q 425 392 442 404" stroke={INK} strokeWidth={D} fill="none" />
      <path d="M 308 400 L 262 388 M 542 400 L 594 392" stroke={INK} strokeWidth={D} fill="none" />

      {/* mouth: a curious smile */}
      <path d="M 382 482 Q 428 530 476 478" stroke={INK} strokeWidth={D + 1} fill="none" />
      <path d="M 376 476 Q 382 482 388 488 M 470 472 Q 476 478 482 484" stroke={INK} strokeWidth={D - 2} fill="none" />
    </g>
  );
};

export const Avatar: React.FC<AvatarProps> = ({variant}) => (
  <AbsoluteFill style={{background: variant === 'circle' ? 'transparent' : '#120e0b'}}>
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
