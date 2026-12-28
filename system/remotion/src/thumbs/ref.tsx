// Reference sheets of our own characters, to join to an image prompt (D-103: our style, never another channel's).
import React from 'react';
import {AbsoluteFill, Composition, registerRoot} from 'remotion';
import {CharacterLook} from '../characters/look';
import '../fonts';
import {byId} from '../characters/cast';
import {CharacterDef} from '../characters/types';
import {Person} from '../v008/lib';
import {IWATA} from '../v012/props';

const SONY: CharacterDef = {id: 'sony-engineer', name: 'Engineer', role: 'extra', description: 'invented engineer', skin: '#f1cba5', head: 'round', hair: {style: 'short', color: '#1d1c22'}, outfit: {kind: 'suit', color: '#2f3f6b', shirt: '#ffffff', tie: '#e0413a'}, default_expr: 'smug'};
const WHO: Record<string, CharacterDef> = {musk: byId('elon-musk'), huang: byId('jensen-huang'), iwata: IWATA, sony: SONY};
const Ref: React.FC<{who: string}> = ({who}) => <CharacterLook.Provider value="sticker3"><AbsoluteFill style={{background: '#d9dee6'}}><svg width={1200} height={1200} viewBox="0 0 1200 1200">
  <Person c={WHO[who]} x={600} y={1130} s={1.6} t={0.4} seed={3} tn={0.2} ex="smug" sh={0} badge={false} />
</svg></AbsoluteFill></CharacterLook.Provider>;
const Root: React.FC = () => <>{Object.keys(WHO).map((who) => <Composition key={who} id={`ref-${who}`} component={Ref} width={1200} height={1200} fps={30} durationInFrames={1} defaultProps={{who}} />)}</>;
registerRoot(Root);
