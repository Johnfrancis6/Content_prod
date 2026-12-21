// D-112 demo (10 s): the hybrid style — clean flat vector world + ink characters + marker notes drawn on screen.
// The founder walks in with a stack of banknotes, presents a growth chart; a red marker arrow draws itself
// downward, the notes fly away (gag), the founder panics, the investor facepalms. Look 'ink', palette provisional.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Character} from './Character';
import {byId} from './cast';
import {Beat, blink, breath, keys, perform, seg, walkPath} from './anim';
import {CharacterLook, InkFilter, inkFilterId} from './look';
import {PALETTE_V2 as C} from './palette';

export const INK_DEMO_FRAMES = 300;
const F_BEATS: Beat[] = [{t: 3.4, pose: 'present', hold: 1.6}, {t: 7.0, pose: 'wide', hold: 0.9}];
const I_BEATS: Beat[] = [{t: 7.6, pose: 'facepalm', hold: 1.6}];

// a marker stroke that writes itself between t0 and t1 (pathLength=1 → dash offset)
const Marker: React.FC<{d: string; t: number; t0: number; t1: number; color: string; w?: number}> = ({d, t, t0, t1, color, w = 14}) => {
  const k = seg(t, t0, t1);
  if (k <= 0) return null;
  return <path d={d} pathLength={1} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round"
    strokeDasharray="1 1" strokeDashoffset={1 - k} opacity={0.92} />;
};

export const InkDemo: React.FC = () => {
  const t = useCurrentFrame() / 30;
  const fo = byId('founder'), inv = byId('investor');
  const S = 1.0;
  const w = walkPath(t, 0.2, 7);
  const fx = 120 + w.adv * S;
  const fp = perform(t, F_BEATS);
  const ip = perform(t, I_BEATS);
  const fExpr = t < 6.1 ? 'happy' : t < 7.0 ? 'surprised' : t < 8.4 ? 'shout' : 'sad';
  const iExpr = t < 6.1 ? 'smug' : t < 7.6 ? 'skeptic' : 'worried';
  const holding = t < 6.3; // the notes leave his hand at 6.3 s
  // flying notes (gag)
  const notes = [0, 1, 2, 3, 4].map((i) => {
    const u = Math.max(0, t - 6.3 - i * 0.06);
    return {x: fx + 40 + u * (260 + i * 70), y: 560 - u * (420 - i * 50) + u * u * 60, r: u * (200 + i * 90), on: t > 6.3};
  });
  const chartUp = 'M1180 520 L1290 470 L1380 430 L1480 360';
  const crash = 'M1480 360 Q1530 420 1560 620 L1530 590 M1560 620 L1590 585';
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        {/* clean flat vector world (stand-in for a generated set) */}
        <rect x={0} y={0} width={1920} height={1080} fill={C.cream} />
        {[[90, 260, 180, 560], [300, 380, 140, 440], [1640, 300, 200, 520], [1480, 420, 130, 400]].map(([x, y, w2, h], i) => (
          <g key={i} opacity={0.9}>
            <rect x={x} y={y} width={w2} height={h} fill={i % 2 ? '#9FD0CF' : C.teal} />
            {Array.from({length: Math.floor(h / 60)}).map((_, j) => <rect key={j} x={x + 18} y={y + 24 + j * 60} width={w2 - 36} height={22} fill={C.cream} opacity={0.55} />)}
          </g>
        ))}
        <rect x={0} y={820} width={1920} height={260} fill={C.navy} />
        <rect x={0} y={820} width={1920} height={14} fill="#3B4A6B" />
        {/* the board with the chart (flat vector) */}
        <rect x={1120} y={250} width={560} height={420} rx={10} fill="#FBF8F0" />
        <rect x={1120} y={640} width={560} height={30} fill="#3B4A6B" />
        <path d="M1160 300 V600 H1650" fill="none" stroke={C.navy} strokeWidth={6} />
        {/* marker notes, ink-wobbled */}
        <InkFilter seed={41} />
        <g filter={`url(#${inkFilterId(41)})`}>
          <Marker d={chartUp} t={t} t0={3.6} t1={4.6} color={C.green} />
          <Marker d="M1470 330 m-34 0 a34 34 0 1 0 68 0 a34 34 0 1 0 -68 0" t={t} t0={4.7} t1={5.2} color={C.green} w={8} />
          <Marker d={crash} t={t} t0={6.0} t1={6.5} color={C.red} w={18} />
          <Marker d="M1600 470 l40 -40 M1606 520 l52 -12" t={t} t0={6.5} t1={6.8} color={C.red} w={9} />
        </g>
        <CharacterLook.Provider value="ink">
          <Character def={inv} x={1820} y={860} scale={0.82} flip prop={null}
            pose={ip.pose} bodyDy={breath(t, 1)} headDy={ip.headDy} tilt={ip.tilt}
            expr={iExpr} blink={blink(t, 7)} turn={0.4} look={keys(t, [[3.4, 0], [3.8, 1]])} />
          <Character def={fo} x={fx} y={880} scale={S} prop={holding ? 'banknotes' : null}
            pose={w.walking || t < 3.4 ? w.arms : fp.pose} feet={w.feet} narrow={w.narrow}
            bodyDy={w.bodyDy + (w.walking ? 0 : breath(t)) - (t > 6.3 && t < 6.7 ? Math.sin((t - 6.3) * Math.PI / 0.4) * 40 : 0)}
            headDy={w.headDy + fp.headDy} tilt={w.tilt + fp.tilt + (t > 8.4 ? 8 : 0)}
            expr={fExpr} blink={blink(t, 2)} turn={0.5}
            fx={[{kind: 'exclaim', t: t - 6.3, until: 1.4}, {kind: 'sweat', t: t - 8.3}]} />
          <InkFilter seed={77} />
          <g filter={`url(#${inkFilterId(77)})`}>
            {notes.map((n, i) => n.on && (
              <g key={i} transform={`translate(${n.x} ${n.y}) rotate(${n.r})`}>
                <rect x={-36} y={-18} width={72} height={36} fill="#A8DCA0" stroke={C.ink} strokeWidth={4} />
                <circle cx={0} cy={0} r={8} fill="none" stroke={C.green} strokeWidth={3} />
              </g>
            ))}
          </g>
        </CharacterLook.Provider>
      </svg>
    </AbsoluteFill>
  );
};
