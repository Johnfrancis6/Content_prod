// Model sheet of one character (expressions, poses, turns) and the line-up of the whole base.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Character} from './Character';
import {CAST, byId, extra} from './cast';
import {EXPRS, POSES} from './library';
import {ExprName, PoseName, PropName} from './types';
import {CharacterLook, Look} from './look';
import {PALETTE_V2} from './palette';

const BG = '#fbf7ef';
const label: React.CSSProperties = {fontFamily: 'Arial, sans-serif', fontSize: 22, fill: '#555'} as any;

export const CastSheet: React.FC<{id: string; look?: Look}> = ({id, look = 'sticker'}) => {
  const def = byId(id);
  const ex: ExprName[] = ['neutral', 'happy', 'laugh', 'smug', 'skeptic', 'worried', 'angry', 'surprised'];
  const po: PoseName[] = ['idle', 'point', 'present', 'wave', 'shrug', 'cheer', 'think', 'crossed'];
  const W = 1920 / 8;
  return (
    <AbsoluteFill style={{background: look === 'ink' ? PALETTE_V2.cream : BG}}>
      <CharacterLook.Provider value={look}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <text x={30} y={46} style={{...label, fontSize: 34, fill: '#222', fontWeight: 700} as any}>{def.name} · {def.id} · {def.role}{def.real_person ? ' · real person' : ''}</text>
        {ex.map((e, i) => (
          <g key={e}>
            <Character lineK={1} def={def} expr={e} pose="idle" prop={null} x={W * i + W / 2} y={470} scale={0.66} />
            <text x={W * i + W / 2} y={505} textAnchor="middle" style={label as any}>{e}</text>
          </g>
        ))}
        {po.map((p, i) => (
          <g key={p}>
            <Character lineK={1} def={def} pose={p} expr={p === 'cheer' ? 'laugh' : p === 'think' ? 'skeptic' : undefined} prop={p === 'idle' ? undefined : null} turn={i === 1 ? 0.5 : 0} x={W * i + W / 2} y={1010} scale={0.66} />
            <text x={W * i + W / 2} y={1046} textAnchor="middle" style={label as any}>{p}</text>
          </g>
        ))}
      </svg>
      </CharacterLook.Provider>
    </AbsoluteFill>
  );
};

export const CastLineup: React.FC<{look?: Look}> = ({look = 'sticker'}) => {
  const all = [...CAST, extra(1), extra(2), extra(3)];
  const W = 1920 / all.length;
  return (
    <AbsoluteFill style={{background: look === 'ink' ? PALETTE_V2.cream : BG}}>
      <CharacterLook.Provider value={look}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <text x={30} y={60} style={{...label, fontSize: 40, fill: '#222', fontWeight: 700} as any}>{look === 'ink' ? 'Whose Dime — character base v2 "ink" (D-112, palette provisional)' : look === 'sticker2' ? 'Whose Dime — sticker retouched (D-113, study)' : 'Whose Dime — character base v3'}</text>
        {all.map((c, i) => (
          <g key={c.id}>
            <Character lineK={1} def={c} x={W * i + W / 2} y={820} scale={Math.min(1, (W * 1.25) / 400)} />
            <text x={W * i + W / 2} y={870} textAnchor="middle" style={{...label, fontSize: 24} as any}>{c.name}</text>
            <text x={W * i + W / 2} y={902} textAnchor="middle" style={{...label, fontSize: 18, fill: '#999'} as any}>{c.role}</text>
          </g>
        ))}
      </svg>
      </CharacterLook.Provider>
    </AbsoluteFill>
  );
};
export const ALL_PROPS: PropName[] = ['cocktail', 'laptop', 'cheque', 'mug', 'notepad', 'pen', 'phone', 'mic', 'briefcase', 'paper', 'banknotes'];
