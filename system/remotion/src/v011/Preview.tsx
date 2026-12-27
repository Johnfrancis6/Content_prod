// 011: check sheet of the sets and props alone (no voice needed): frame i = item i.
import React from 'react';
import {AbsoluteFill, Composition, registerRoot, useCurrentFrame} from 'remotion';
import {Camera} from '../camera/camera';
import {CharacterLook} from '../characters/look';
import '../fonts';
import '@fontsource/inter/800.css';
import {Layer, Person} from './lib';
import * as S from './sets';
import * as P from './props';
const Bk: React.FC<{children: React.ReactNode}> = ({children}) => <Layer depth={0.92}>{children}</Layer>;
const two = <><P.BigStove x={620} y={960} t={1} mood="calm" lid={0.5} heat={0.6} /><P.LittleStove x={1080} y={960} t={1} mood="happy" /><Person c={P.COOK} x={1420} y={960} s={0.95} t={1} rest="hips" /></>;
const ITEMS: React.ReactNode[] = [
  <><Bk><S.BenchBack /></Bk><Layer><S.BenchTop /><P.Board x={960} y={730} s={1.3} hot={0.8} lift={0.7} /><P.Bin x={1650} y={1060} /></Layer></>,
  <Bk><S.Depot t={1} on={(r) => (r > 0 ? 1 : 0.2)} /></Bk>,
  <><Bk><S.Home /></Bk><Layer>{two}</Layer></>, <><Bk><S.Home eve={1} /></Bk><Layer>{two}</Layer></>,
  <Bk><S.NightStreet t={1}><P.LittleStove x={1980} y={656} s={0.8} t={1} mood="proud" /></S.NightStreet></Bk>,
  <><Bk><S.Library red={0.4} /></Bk><Layer><P.Book x={960} y={760} L={<P.Lines />} R={<P.Knob x={0} y={0} marks={['5', '6', '7', '8']} hot="7" />} /><S.DeskLamp x={420} y={900} s={1.4} /></Layer></>,
  <><Bk><S.DeepKitchen /></Bk><Layer><S.Oven x={960} y={940}><P.Souffle x={0} y={-114} s={0.9} u={0.8} /></S.Oven><Person c={P.BURNT} x={400} y={960} s={0.95} t={1} ex="worried" /></Layer></>,
  <Bk><S.DeepKitchen dawn={1} door={1} /></Bk>, <Bk><S.Corridor /></Bk>, <Bk><S.FridgeShop t={1} notice={1} closing={1} /></Bk>, <Bk><S.ColdStore t={1} left={0.6} /></Bk>, <Bk><S.Border up={0.3} /></Bk>,
  <><Bk><S.Dining /></Bk><Layer><P.Fridge x={1300} y={960} open={1} /><P.Tower x={800} y={960} pull={1} t={1} /></Layer></>,
  <><Bk><S.Bar /></Bk><Layer><S.Counter y={900} /><P.Pancakes x={700} y={850} n={8} bad={5} /><P.Pancakes x={1200} y={850} n={4} /></Layer></>,
  <Bk><S.FromAbove /></Bk>, <Bk><S.Fab /></Bk>, <Bk><S.Hall /></Bk>, <Bk><S.GreenShop t={1} shut={0.5} /></Bk>, <><Bk><S.IronDoor /></Bk><Layer><S.Padlock x={900} y={400} /></Layer></>, <Bk><S.Site t={1} up={1} /></Bk>,
];
const V: React.FC = () => { const f = useCurrentFrame(); return <AbsoluteFill><CharacterLook.Provider value="sticker3"><Camera cam={{x: 960, y: 540, zoom: 1}}>{ITEMS[f]}</Camera></CharacterLook.Provider></AbsoluteFill>; };
const Root: React.FC = () => <Composition id="P011" component={V} fps={30} width={1920} height={1080} durationInFrames={ITEMS.length} />;
registerRoot(Root);
