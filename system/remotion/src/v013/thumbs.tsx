// 013: the three thumbnails (D-146): BLACKSTONE in capitals, one big face with one emotion, one object, dark night and one accent colour. Only the words change.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Person, G, st} from './lib';
import {CharacterLook} from '../characters/look';
import {SCHW, Tower} from './props';
const WORDS = [['HEROIC', 'MISTAKE'], ['WHO GOT', 'RICHER?'], ['SOLD', 'TOO SOON?']];
const F = {fontFamily: 'Inter, sans-serif', fontWeight: 800} as const;
export const Thumbs: React.FC = () => { const i = useCurrentFrame() % 3, w = WORDS[i]; return <CharacterLook.Provider value="sticker3"><AbsoluteFill style={{background: 'linear-gradient(#0d1030, #1d2050 60%, #2a2350)'}}><svg width={1920} height={1080} viewBox="0 0 1920 1080">
  <defs><radialGradient id="tg"><stop offset="0" stopColor="#ffcf3a" stopOpacity={0.6} /><stop offset="1" stopColor="#ffcf3a" stopOpacity={0} /></radialGradient></defs>
  <ellipse cx={1420} cy={760} rx={620} ry={560} fill="url(#tg)" />
  <Tower x={1440} y={1200} w={560} h={640} name="BLACKROCK" z={86} lit={1} seed={3} c="#14151f" warm="#ffcf3a" />
  <G x={0} y={0} s={1}><Person c={SCHW} x={500} y={1945} s={3.05} t={0.2} seed={3} tn={0.5} lk={0.95} ex="sad" sh={0} /></G>
  <text x={960} y={196} textAnchor="middle" fontSize={226} letterSpacing={-6} fill="#fff" stroke="#0b0c18" strokeWidth={26} paintOrder="stroke" {...F}>BLACKSTONE</text>
  <G x={1390} y={352} r={-2.5}><path d={`M-455 -82 H455 V82 H-455Z`} fill="#ffcf3a" {...st(12)} /><text x={0} y={42} textAnchor="middle" fontSize={i === 1 ? 96 : 102} letterSpacing={-3} fill="#12131d" {...F}>{w.join(' ')}</text></G>
</svg></AbsoluteFill></CharacterLook.Provider>; };
