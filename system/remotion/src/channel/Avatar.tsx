// Channel profile picture (Franco, 2026-12-06): a young "nerdy student", black hair with a
// cowlick, round glasses (one lens hidden by a reflection with a small dime, the other clear),
// right hand scratching his head, puzzled and curious, hoodie, Lamp palette (dark + amber).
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

      {/* hoodie: shoulders, hood collar, strings */}
      <path d="M 180 800 C 190 640, 260 575, 425 572 C 590 575, 660 640, 672 800 Z" fill="#3b4a5e" stroke={INK} strokeWidth={W} />
      <path d="M 300 600 C 330 660, 520 660, 552 600" fill="#2c384a" stroke={INK} strokeWidth={D} />
      <path d="M 392 640 L 382 735 M 462 640 L 470 735" stroke={INK} strokeWidth={D} fill="none" />

      {/* raised right arm (his right = viewer's left): sleeve from shoulder up beside the head */}
      <path d="M 250 640 C 175 600, 150 520, 190 430 L 250 455 C 228 515, 245 565, 300 600 Z" fill="#3b4a5e" stroke={INK} strokeWidth={W} />
      {/* forearm up to the hand */}
      <path d="M 188 438 C 186 395, 196 360, 212 322 L 270 336 C 258 370, 252 410, 252 458 Z" fill="#3b4a5e" stroke={INK} strokeWidth={W} />
      <path d="M 212 322 L 270 336" stroke={INK} strokeWidth={D} />

      {/* neck */}
      <path d="M 392 540 L 392 585 Q 425 600 458 585 L 458 540" fill="#ffffff" stroke={INK} strokeWidth={D} />

      {/* head */}
      <ellipse cx={cx} cy={cy} rx={168} ry={162} fill="#ffffff" stroke={INK} strokeWidth={W} />
      <g clipPath="url(#head)">
        <path d="M 270 420 C 285 520, 380 560, 470 552 C 360 560, 280 500, 270 420 Z" fill="#d8d8d8" />
        {/* hair: black cap with a side part */}
        <path d="M 250 380 C 240 250, 330 205, 430 210 C 540 212, 610 270, 600 365 C 560 330, 520 300, 470 292 C 440 318, 380 330, 330 322 C 300 335, 270 355, 250 380 Z" fill="#151515" />
      </g>
      <ellipse cx={cx} cy={cy} rx={168} ry={162} fill="none" stroke={INK} strokeWidth={W} />
      {/* cowlick */}
      <path d="M 455 232 C 445 185, 480 160, 512 172 C 488 180, 478 200, 482 232 Z" fill="#151515" stroke={INK} strokeWidth={D} />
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
        <circle cx={492} cy={410} r={50} fill="#dfeef5" />
        <path d="M 440 440 L 490 358 L 520 358 L 466 460 Z" fill="#ffffff" />
        <path d="M 498 470 L 538 400 L 548 412 L 512 470 Z" fill="#ffffff" />
        <circle cx={515} cy={432} r={15} fill={AMBER} stroke={INK} strokeWidth={3} />
        <circle cx={515} cy={432} r={9} fill="none" stroke={INK} strokeWidth={1.5} opacity={0.6} />
      </g>
      <circle cx={492} cy={410} r={50} fill="none" stroke={INK} strokeWidth={D + 1} />
      <path d="M 408 404 Q 425 392 442 404" stroke={INK} strokeWidth={D} fill="none" />
      <path d="M 308 400 L 262 388 M 542 400 L 594 392" stroke={INK} strokeWidth={D} fill="none" />

      {/* mouth: small, pulled to one side (hmm) */}
      <path d="M 398 496 Q 420 488 440 494 Q 458 500 470 488" stroke={INK} strokeWidth={D + 1} fill="none" />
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
