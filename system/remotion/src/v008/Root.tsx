// 008 animatic: one world per scene, one continuous camera per shot (D-125), sound = 04_audio/voice.wav in public/v3/008-tesla-spacex/.
import React from 'react';
import {AbsoluteFill, Audio, Composition, registerRoot, staticFile, useCurrentFrame} from 'remotion';
import {Camera, camKeys} from '../camera/camera';
import {CharacterLook} from '../characters/look';
import '../fonts';
import '@fontsource/inter/800.css';
import {LIVE, toOld} from './clock';
import {SCENES, END} from './scenes';
import {shorts} from './shorts';

const Shot: React.FC<{t: number; label?: boolean}> = ({t, label}) => {
  const i = SCENES.reduce((k, s, n) => (t >= s.from - 1e-6 ? n : k), 0), s = SCENES[i];
  const sh = s.shots.reduce((k, x) => (t >= x.from - 1e-6 ? x : k), s.shots[0]);
  const D = s.draw, Over = s.over; LIVE.T = t;
  return (
    <AbsoluteFill style={{background: s.bg ?? '#111'}}>
      <CharacterLook.Provider value="sticker3"><Camera cam={camKeys(t, sh.keys)}><D t={toOld(t)} T={t} /></Camera></CharacterLook.Provider>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 62%, rgba(10,8,20,0.22) 100%)'}} />
      {Over && <Over T={t} />}
      {label && <div style={{position: 'absolute', left: 24, top: 18, font: '700 30px Inter, sans-serif', color: '#fff', background: 'rgba(0,0,0,.55)', padding: '4px 14px', borderRadius: 8}}>{s.id} · {Math.floor(t / 60)}:{String(Math.floor(t % 60)).padStart(2, '0')}</div>}
    </AbsoluteFill>
  );
};
const Film: React.FC<{label?: boolean; sound?: boolean; at?: number[]}> = ({label, sound = true, at}) => {
  const f = useCurrentFrame();
  return <>{sound && <Audio src={staticFile('v3/008-tesla-spacex/voice.wav')} />}<Shot t={at ? at[f] ?? 0 : f / 30} label={label} /></>;
};
const Root: React.FC = () => <>{shorts}<Composition id="A008" component={Film as any} fps={30} width={1920} height={1080} durationInFrames={Math.round(END * 30)} defaultProps={{label: true, sound: true}} calculateMetadata={({props}) => ((props as any).at ? {durationInFrames: (props as any).at.length} : {})} /></>;
registerRoot(Root);
