// Reference sheets of our own characters, to join to an image prompt (D-103: our style, never another channel's).
import React from 'react';
import {AbsoluteFill, Composition, registerRoot, useCurrentFrame} from 'remotion';
import {CharacterLook} from '../characters/look';
import '../fonts';
import {byId} from '../characters/cast';
import {CharacterDef} from '../characters/types';
import {Person} from '../v008/lib';
import {IWATA} from '../v012/props';

const SONY: CharacterDef = {id: 'sony-engineer', name: 'Engineer', role: 'extra', description: 'invented engineer', skin: '#f1cba5', head: 'round', hair: {style: 'short', color: '#1d1c22'}, outfit: {kind: 'suit', color: '#2f3f6b', shirt: '#ffffff', tie: '#e0413a'}, default_expr: 'smug'};
const WHO: Record<string, CharacterDef> = {musk: byId('elon-musk'), huang: byId('jensen-huang'), iwata: IWATA, sony: SONY};
const EX = ['laugh', 'greedy', 'angry', 'shout', 'surprised', 'worried'] as const;
const IDS = Object.keys(WHO);
// one frame per person and expression; clear = head and shoulders on a transparent ground, to paste into a picture
const Ref: React.FC<{clear?: boolean}> = ({clear}) => { const f = useCurrentFrame(), who = IDS[Math.floor(f / EX.length)], ex = EX[f % EX.length]; return <CharacterLook.Provider value="sticker3"><AbsoluteFill style={{background: clear ? undefined : '#d9dee6'}}><svg width={1200} height={1200} viewBox={clear ? '200 60 800 800' : '0 0 1200 1200'}>
  <Person c={WHO[who]} x={600} y={1130} s={1.6} t={0.4} seed={3} tn={0} ex={ex} sh={0} badge={false} />
</svg></AbsoluteFill></CharacterLook.Provider>; };
const Root: React.FC = () => <>{[false, true].map((clear) => <Composition key={String(clear)} id={clear ? 'ref-clear' : 'ref'} component={Ref} width={1200} height={1200} fps={30} durationInFrames={IDS.length * EX.length} defaultProps={{clear}} />)}</>;
registerRoot(Root);
