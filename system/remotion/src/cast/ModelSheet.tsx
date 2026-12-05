import React from 'react';
import {AbsoluteFill} from 'remotion';
import {STYLES, StyleCtx} from '../lib/style';
import {Character, Pose, Mouth, Brows, HeadShape} from '../components/Character';
import {CAST, EXTRAS, Look} from './nvidia001';

// Model sheet per character (card 04, CA4: >= 4 poses, >= 3 mouths). Base style D-30 on the Lamp tokens (D-43).
export const POSES: Pose[] = ['idle', 'point', 'shrug', 'hips', 'think'];
export const MOUTHS: Mouth[] = ['smile', 'grin', 'o', 'flat', 'frown', 'talk'];
export const BROWS: Brows[] = ['neutral', 'raised', 'worried', 'angry', 'skeptic'];

const PAPER = '#efe7da';
const INK = '#2b1a12';
const font = 'Shantell Sans';

const Fig: React.FC<{id: string; look: Look; bodyW: number; head?: HeadShape; x: number; ground: number; scale: number; pose?: Pose; mouth?: Mouth; brows?: Brows}> = (p) => (
  <Character id={p.id} x={p.x} ground={p.ground} scale={p.scale * (p.look.scale ?? 1)} pose={p.pose} mouth={p.mouth} brows={p.brows}
    outfit={p.look.outfit} wardrobe={p.look.wardrobe} wardrobeShade={p.look.wardrobeShade} hair={p.look.hair}
    hairStyle={p.look.hairStyle} glasses={p.look.glasses} faceless={p.look.faceless} bodyW={p.bodyW} head={p.head} />
);

// Head-only cell: the head of a figure at scale s spans y = ground - 870 s … ground - 520 s
const Head: React.FC<{id: string; look: Look; bodyW: number; head?: HeadShape; cx: number; top: number; s: number; mouth?: Mouth; brows?: Brows; label: string}> = (p) => {
  const ground = p.top + 930 * p.s;
  return (
    <g>
      <clipPath id={`hc-${p.id}`}><rect x={p.cx - 95} y={p.top} width={190} height={360 * p.s} /></clipPath>
      <g clipPath={`url(#hc-${p.id})`}>
        <Fig id={p.id} look={{...p.look, scale: 1}} bodyW={p.bodyW} head={p.head} x={p.cx} ground={ground} scale={p.s} mouth={p.mouth} brows={p.brows} />
      </g>
      <text x={p.cx} y={p.top + 360 * p.s + 30} textAnchor="middle" fontFamily={font} fontSize={24} fill={INK}>{p.label}</text>
    </g>
  );
};

export const ModelSheet: React.FC<{id: string}> = ({id}) => {
  const s = STYLES.A;
  const extras = id === 'extras';
  const c = CAST.find((x) => x.id === id);
  return (
    <AbsoluteFill style={{background: PAPER}}>
      <StyleCtx.Provider value={s}>
        <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
          <rect x={0} y={0} width={1920} height={110} fill={INK} />
          {extras || !c ? (
            <>
              <text x={50} y={74} fontFamily="Kalam" fontWeight={700} fontSize={56} fill={PAPER}>Extras · CH12–CH16 · 001-nvidia</text>
              <text x={1870} y={72} textAnchor="end" fontFamily={font} fontSize={28} fill={PAPER}>never speak · CH15 CH16 faceless, unnamed (D-48)</text>
              {EXTRAS.map((l, i) => (
                <g key={i}>
                  <Fig id={`x${i}`} look={l} bodyW={1} x={190 + i * 310} ground={760} scale={0.62} pose={(['idle', 'think', 'shrug', 'idle', 'idle', 'idle'] as Pose[])[i]} mouth="flat" />
                  <text x={190 + i * 310} y={830} textAnchor="middle" fontFamily={font} fontSize={22} fill={INK}>{l.label}</text>
                </g>
              ))}
              <text x={50} y={1030} fontFamily={font} fontSize={26} fill={INK}>Draft (A3, 2026-12-05) · base style D-30 · Lamp direction until Franco's visual session (D-43) · muted wardrobe, no accent colour</text>
            </>
          ) : (
            <>
              <text x={50} y={74} fontFamily="Kalam" fontWeight={700} fontSize={56} fill={PAPER}>{c.id} · {c.name}</text>
              <text x={1870} y={48} textAnchor="end" fontFamily={font} fontSize={24} fill={PAPER}>{c.tier} · {c.kind}</text>
              <text x={1870} y={86} textAnchor="end" fontFamily={font} fontSize={24} fill={PAPER}>{c.note}</text>
              {/* poses: main look */}
              <text x={50} y={160} fontFamily={font} fontWeight={800} fontSize={28} fill={INK}>Poses</text>
              {POSES.map((p, i) => (
                <g key={p}>
                  <Fig id={`${c.id}p${i}`} look={c.looks[0]} bodyW={c.bodyW} head={c.head} x={150 + i * 235} ground={628} scale={0.48} pose={p} mouth={i === 1 ? 'talk' : 'smile'} brows={i === 4 ? 'skeptic' : 'neutral'} />
                  <text x={150 + i * 235} y={664} textAnchor="middle" fontFamily={font} fontSize={26} fill={INK}>{p}</text>
                </g>
              ))}
              {/* looks by era */}
              <line x1={1270} y1={140} x2={1270} y2={660} stroke={INK} strokeWidth={3} strokeDasharray="8 8" />
              <text x={1300} y={160} fontFamily={font} fontWeight={800} fontSize={28} fill={INK}>Looks</text>
              {c.looks.map((l, i) => {
                const n = c.looks.length;
                const x = 1300 + ((i + 0.5) * 580) / n;
                return (
                  <g key={i}>
                    <Fig id={`${c.id}l${i}`} look={l} bodyW={c.bodyW} head={c.head} x={x} ground={628} scale={n > 2 ? 0.4 : 0.48} mouth="smile" />
                    <text x={x} y={664} textAnchor="middle" fontFamily={font} fontSize={n > 2 ? 20 : 24} fill={INK}>{l.label}</text>
                  </g>
                );
              })}
              {/* mouths and brows, head only */}
              <text x={50} y={715} fontFamily={font} fontWeight={800} fontSize={28} fill={INK}>Mouths</text>
              {MOUTHS.map((m, i) => <Head key={m} id={`${c.id}m${i}`} look={c.looks[0]} bodyW={c.bodyW} head={c.head} cx={130 + i * 165} top={722} s={0.5} mouth={m} label={m} />)}
              <text x={1050} y={715} fontFamily={font} fontWeight={800} fontSize={28} fill={INK}>Brows</text>
              {BROWS.map((b, i) => <Head key={b} id={`${c.id}b${i}`} look={c.looks[0]} bodyW={c.bodyW} head={c.head} cx={1110 + i * 165} top={722} s={0.5} mouth="flat" brows={b} label={b} />)}
              <text x={50} y={1030} fontFamily={font} fontSize={22} fill={INK}>Draft (A3, 2026-12-05) · base style D-30 · Lamp until Franco's visual session (D-43)</text>
              {c.kind.startsWith('real') && <text x={50} y={1062} fontFamily={font} fontSize={22} fill={INK}>Real person: light resemblance from public, era-correct traits; no exaggerated feature, no caricature; caption card (D-48, D-50)</text>}
            </>
          )}
        </svg>
      </StyleCtx.Provider>
    </AbsoluteFill>
  );
};

export const SHEET_IDS = [...CAST.map((c) => c.id), 'extras'];
