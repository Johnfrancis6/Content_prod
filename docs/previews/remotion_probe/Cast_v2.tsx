import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';

const INK = '#141414';
const LW = 10;
const FACE = '#ffffff';
const FACE_SH = '#c4c4c4';
const BG = '#c9d4d8';
const FLOOR_SH = '#9eabb0';

type Look = {
  id: string;
  cx: number;
  body: string;
  bodySh: string;
  hair: string;
  hairSh: string;
  blinkAt: number[];
  phase: number;
  kind: 'founder' | 'banker';
};

// Egg-shaped body path centred on cx, from top y0 to bottom y1
const egg = (cx: number, y0: number, y1: number, w: number) => {
  const h = y1 - y0;
  return `M ${cx} ${y0}
    C ${cx + w * 0.34} ${y0}, ${cx + w * 0.52} ${y0 + h * 0.28}, ${cx + w * 0.55} ${y0 + h * 0.6}
    C ${cx + w * 0.58} ${y0 + h * 0.9}, ${cx + w * 0.32} ${y1}, ${cx} ${y1}
    C ${cx - w * 0.32} ${y1}, ${cx - w * 0.58} ${y0 + h * 0.9}, ${cx - w * 0.55} ${y0 + h * 0.6}
    C ${cx - w * 0.52} ${y0 + h * 0.28}, ${cx - w * 0.34} ${y0}, ${cx} ${y0} Z`;
};

const Character: React.FC<{c: Look; frame: number}> = ({c, frame}) => {
  const bob = Math.sin(frame * 0.1 + c.phase) * 3;
  const tilt = Math.sin(frame * 0.06 + c.phase) * 1.5;
  const blink = c.blinkAt.some((b) => frame >= b && frame < b + 4) ? 0.12 : 1;
  const cx = c.cx;
  // v2 proportions measured on standing_reference_02.png (head width = 1):
  // body width 0.92, body height 1.18, legs 0.64, head-body gap 0.06
  const HY = 250 + bob;
  const RX = 150;
  const RY = 140;
  const bodyTop = 462;
  const bodyBot = 840;
  const bodyW = 330;
  const bodyD = egg(cx, bodyTop + bob * 0.4, bodyBot, bodyW);
  // body drawn in the v1 coordinate frame, then narrowed and lifted
  const K = 0.758; // horizontal: 330 -> 250 egg width (≈276 px wide)
  const KV = 0.937; // vertical: 378 -> 354 px tall
  const NEW_TOP = 408;
  const NEW_BOT = NEW_TOP + (bodyBot - bodyTop) * KV;
  const bodyTf = `translate(${cx} ${NEW_TOP}) scale(${K} ${KV}) translate(${-cx} ${-bodyTop})`;
  const mx = (x: number) => cx + (x - cx) * K;
  const my = (y: number) => NEW_TOP + (y - bodyTop) * KV;

  return (
    <g>
      {/* floor shadow */}
      <ellipse cx={cx} cy={972} rx={150} ry={26} fill={FLOOR_SH} />

      {/* stick legs + feet */}
      <g stroke={INK} strokeWidth={LW} strokeLinecap="round" fill="none">
        <path d={`M ${cx - 38} ${NEW_BOT - 8} L ${cx - 40} 956 L ${cx - 64} 970`} strokeLinejoin="round" />
        <path d={`M ${cx + 38} ${NEW_BOT - 8} L ${cx + 40} 956 L ${cx + 64} 970`} strokeLinejoin="round" />
      </g>


      {/* body */}
      <defs>
        <clipPath id={`body-${c.id}`}>
          <path d={bodyD} />
        </clipPath>
        <clipPath id={`head-${c.id}`}>
          <ellipse cx={cx} cy={HY} rx={RX} ry={RY} />
        </clipPath>
      </defs>
      <g transform={bodyTf}>
      <path d={bodyD} fill={c.body} />
      <g clipPath={`url(#body-${c.id})`}>
        <ellipse cx={cx - 225} cy={680} rx={120} ry={300} fill={c.bodySh} />
        {c.kind === 'founder' && (
          <>
            {/* hood around the neck */}
            <path d={`M ${cx - 92} ${bodyTop + 34} C ${cx - 70} ${bodyTop + 100}, ${cx + 70} ${bodyTop + 100}, ${cx + 92} ${bodyTop + 34} L ${cx + 140} ${bodyTop - 20} L ${cx - 140} ${bodyTop - 20} Z`} fill={c.bodySh} />
            {/* pocket */}
            <path d={`M ${cx - 80} 712 L ${cx + 80} 712 L ${cx + 98} 790 L ${cx - 98} 790 Z`} fill={c.bodySh} opacity={0.55} />
          </>
        )}
        {c.kind === 'banker' && (
          <>
            {/* shirt V */}
            <path d={`M ${cx - 70} ${bodyTop - 10} L ${cx} ${bodyTop + 150} L ${cx + 70} ${bodyTop - 10} Z`} fill="#f4f4f2" />
            <path d={`M ${cx + 10} ${bodyTop + 30} L ${cx + 60} ${bodyTop + 10} L ${cx + 30} ${bodyTop + 120} Z`} fill="#d9dde3" />
          </>
        )}
      </g>
      {/* body details */}
      {c.kind === 'founder' && (
        <g stroke={INK} fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d={`M ${cx - 92} ${bodyTop + 34} C ${cx - 70} ${bodyTop + 100}, ${cx + 70} ${bodyTop + 100}, ${cx + 92} ${bodyTop + 34}`} vectorEffect="non-scaling-stroke" strokeWidth={7} />
          <path d={`M ${cx - 28} ${bodyTop + 80} L ${cx - 36} ${bodyTop + 170}`} vectorEffect="non-scaling-stroke" strokeWidth={6} />
          <path d={`M ${cx + 28} ${bodyTop + 80} L ${cx + 36} ${bodyTop + 170}`} vectorEffect="non-scaling-stroke" strokeWidth={6} />
          <path d={`M ${cx - 80} 712 L ${cx + 80} 712 L ${cx + 98} 790 L ${cx - 98} 790 Z`} vectorEffect="non-scaling-stroke" strokeWidth={7} />
        </g>
      )}
      {c.kind === 'banker' && (
        <g stroke={INK} vectorEffect="non-scaling-stroke" strokeWidth={7} fill="none" strokeLinejoin="round" strokeLinecap="round">
          {/* lapels */}
          <path d={`M ${cx - 52} ${bodyTop + 6} L ${cx - 104} ${bodyTop + 70} L ${cx - 78} ${bodyTop + 92} L ${cx - 98} ${bodyTop + 120} L ${cx} ${bodyTop + 150}`} fill={c.body} />
          <path d={`M ${cx + 52} ${bodyTop + 6} L ${cx + 104} ${bodyTop + 70} L ${cx + 78} ${bodyTop + 92} L ${cx + 98} ${bodyTop + 120} L ${cx} ${bodyTop + 150}`} fill={c.body} />
          {/* pearl necklace */}
          <path d={`M ${cx - 50} ${bodyTop + 8} Q ${cx} ${bodyTop + 70} ${cx + 50} ${bodyTop + 8}`} stroke="none" />
        </g>
      )}

      <path d={bodyD} fill="none" stroke={INK} vectorEffect="non-scaling-stroke" strokeWidth={LW} strokeLinejoin="round" />
      {/* arm lines drawn on the body, as in the reference */}
      <path d={`M ${cx - 112} ${bodyTop + 95} C ${cx - 136} ${bodyTop + 160}, ${cx - 132} ${bodyTop + 220}, ${cx - 112} ${bodyTop + 262}`} stroke={INK} vectorEffect="non-scaling-stroke" strokeWidth={LW - 1} fill="none" strokeLinecap="round" />
      <path d={`M ${cx + 116} ${bodyTop + 100} C ${cx + 138} ${bodyTop + 160}, ${cx + 136} ${bodyTop + 212}, ${cx + 120} ${bodyTop + 248}`} stroke={INK} vectorEffect="non-scaling-stroke" strokeWidth={LW - 1} fill="none" strokeLinecap="round" />

      </g>
      {c.kind === 'founder' && (
        <g fill="#f4f1ea" stroke={INK} strokeWidth={4}>
          <circle cx={mx(cx - 36)} cy={my(bodyTop + 176)} r={7} />
          <circle cx={mx(cx + 36)} cy={my(bodyTop + 176)} r={7} />
        </g>
      )}
      {c.kind === 'banker' &&
        Array.from({length: 9}).map((_, i) => {
          const t = i / 8;
          const x = cx - 50 + 100 * t;
          const y = bodyTop + 8 + 62 * (1 - (2 * t - 1) * (2 * t - 1)) * 0.95;
          return <circle key={i} cx={mx(x)} cy={my(y)} r={7} fill="#fbfaf5" stroke={INK} strokeWidth={3} />;
        })}
      {/* floating head */}
      <g transform={`rotate(${tilt} ${cx} ${HY + 100})`}>
        {c.kind === 'banker' && (
          <g>
            {/* bun */}
            <circle cx={cx + 20} cy={HY - RY - 18} r={52} fill={c.hair} stroke={INK} strokeWidth={LW} />
            <path d={`M ${cx - 10} ${HY - RY - 40} Q ${cx + 20} ${HY - RY - 58} ${cx + 48} ${HY - RY - 34}`} stroke={c.hairSh} strokeWidth={8} fill="none" strokeLinecap="round" />
          </g>
        )}
        <ellipse cx={cx} cy={HY} rx={RX} ry={RY} fill={FACE_SH} />
        <g clipPath={`url(#head-${c.id})`}>
          <ellipse cx={cx + 30} cy={HY - 6} rx={RX} ry={RY + 6} fill={FACE} />
          {/* hair cap */}
          {c.kind === 'founder' ? (
            <>
              <path
                d={`M ${cx - 200} ${HY - 200} L ${cx + 200} ${HY - 200} L ${cx + 200} ${HY - 52}
                    C ${cx + 120} ${HY - 40}, ${cx + 60} ${HY - 78}, ${cx + 10} ${HY - 70}
                    C ${cx - 40} ${HY - 62}, ${cx - 70} ${HY - 40}, ${cx - 105} ${HY - 50}
                    C ${cx - 130} ${HY - 30}, ${cx - 145} ${HY + 10}, ${cx - 200} ${HY + 20} Z`}
                fill={c.hair}
              />
              <path d={`M ${cx - 200} ${HY - 200} L ${cx - 60} ${HY - 200} C ${cx - 120} ${HY - 140}, ${cx - 150} ${HY - 80}, ${cx - 200} ${HY - 40} Z`} fill={c.hairSh} />
            </>
          ) : (
            <>
              <path
                d={`M ${cx - 200} ${HY - 200} L ${cx + 200} ${HY - 200} L ${cx + 200} ${HY + 10}
                    C ${cx + 150} ${HY - 20}, ${cx + 120} ${HY - 70}, ${cx + 40} ${HY - 88}
                    C ${cx - 20} ${HY - 70}, ${cx - 90} ${HY - 60}, ${cx - 130} ${HY + 10}
                    L ${cx - 200} ${HY + 40} Z`}
                fill={c.hair}
              />
              <path d={`M ${cx + 40} ${HY - 88} C ${cx + 20} ${HY - 120}, ${cx - 30} ${HY - 140}, ${cx - 80} ${HY - 130}`} stroke={c.hairSh} strokeWidth={9} fill="none" strokeLinecap="round" />
            </>
          )}
        </g>
        {/* hair edge line */}
        {c.kind === 'founder' ? (
          <path
            d={`M ${cx + 148} ${HY - 40} C ${cx + 120} ${HY - 40}, ${cx + 60} ${HY - 78}, ${cx + 10} ${HY - 70} C ${cx - 40} ${HY - 62}, ${cx - 70} ${HY - 40}, ${cx - 105} ${HY - 50} C ${cx - 125} ${HY - 34}, ${cx - 138} ${HY - 10}, ${cx - 148} ${HY + 4}`}
            stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round"
          />
        ) : (
          <path
            d={`M ${cx + 145} ${HY - 18} C ${cx + 130} ${HY - 40}, ${cx + 110} ${HY - 72}, ${cx + 40} ${HY - 88} C ${cx - 20} ${HY - 70}, ${cx - 90} ${HY - 60}, ${cx - 128} ${HY + 4}`}
            stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round"
          />
        )}
        {/* founder tuft */}
        {c.kind === 'founder' && (
          <path d={`M ${cx + 5} ${HY - RY + 2} C ${cx + 8} ${HY - RY - 40}, ${cx + 45} ${HY - RY - 46}, ${cx + 60} ${HY - RY - 30} C ${cx + 40} ${HY - RY - 28}, ${cx + 34} ${HY - RY - 10}, ${cx + 38} ${HY - RY + 4}`} fill={c.hair} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        )}
        <ellipse cx={cx} cy={HY} rx={RX} ry={RY} fill="none" stroke={INK} strokeWidth={LW} />

        {/* eyes */}
        {c.kind === 'banker' && (
          <g stroke={INK} strokeWidth={6} fill="#ffffff" fillOpacity={0.15}>
            <ellipse cx={cx - 48} cy={HY + 6} rx={40} ry={34} />
            <ellipse cx={cx + 48} cy={HY + 6} rx={40} ry={34} />
            <path d={`M ${cx - 8} ${HY + 2} Q ${cx} ${HY - 6} ${cx + 8} ${HY + 2}`} fill="none" />
          </g>
        )}
        <ellipse cx={cx - 46} cy={HY + 6} rx={9} ry={17 * blink} fill={INK} />
        <ellipse cx={cx + 46} cy={HY + 6} rx={9} ry={17 * blink} fill={INK} />
        {blink === 1 && (
          <>
            <circle cx={cx - 43} cy={HY - 2} r={3} fill="#fff" />
            <circle cx={cx + 49} cy={HY - 2} r={3} fill="#fff" />
          </>
        )}
        {c.kind === 'founder' ? (
          <>
            <path d={`M ${cx - 70} ${HY - 34} Q ${cx - 46} ${HY - 46} ${cx - 22} ${HY - 36}`} stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" />
            <path d={`M ${cx + 22} ${HY - 40} Q ${cx + 46} ${HY - 54} ${cx + 70} ${HY - 42}`} stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" />
            {/* confident grin */}
            <path d={`M ${cx - 46} ${HY + 62} C ${cx - 20} ${HY + 84}, ${cx + 30} ${HY + 82}, ${cx + 58} ${HY + 52}`} stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />
          </>
        ) : (
          <>
            {/* lashes */}
            <path d={`M ${cx - 62} ${HY - 10} l -10 -8 M ${cx + 62} ${HY - 10} l 10 -8`} stroke={INK} strokeWidth={5} strokeLinecap="round" />
            <path d={`M ${cx - 26} ${HY + 66} Q ${cx} ${HY + 78} ${cx + 26} ${HY + 66}`} stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />
            <circle cx={cx - RX + 6} cy={HY + 40} r={9} fill="#e2b847" stroke={INK} strokeWidth={4} />
          </>
        )}
      </g>
    </g>
  );
};

export const CastV2: React.FC = () => {
  const frame = useCurrentFrame();
  const cast: Look[] = [
    {id: 'founder', cx: 700, body: '#e0a82e', bodySh: '#b98419', hair: '#3a2a20', hairSh: '#241912', blinkAt: [30, 92], phase: 0, kind: 'founder'},
    {id: 'banker', cx: 1220, body: '#34466b', bodySh: '#25334f', hair: '#5b3a24', hairSh: '#3e2717', blinkAt: [56, 110], phase: 1.7, kind: 'banker'},
  ];
  return (
    <AbsoluteFill style={{backgroundColor: BG}}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        {cast.map((c) => (
          <Character key={c.id} c={c} frame={frame} />
        ))}
      </svg>
    </AbsoluteFill>
  );
};
