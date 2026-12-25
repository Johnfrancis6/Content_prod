// Style review, steps 2-4 together (talks, set, text): 007 10:31.2 to 10:40.5, ASML asks Philips for money.
// A = as in the final. N = D-125 movement, real gestures, camera on who speaks, illustrated set D2 (Drive channel/style/v2/D2.png
// copied to public/v3/review_D2.png, not in git), PHILIPS on the building's wall, bubbles close to the speaker.
import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import raw from '../../../../videos/007-asml/05_production/animatic.json';
import {Cam, Camera, Layer, move, push} from '../camera/camera';
import {blink, breath, clamp, keys, lerp, mixPose, perform, seg, walkPath} from '../characters/anim';
import {Character} from '../characters/Character';
import {company} from '../characters/company';
import {CharacterLook} from '../characters/look';
import {anon, reachTo, toLocal} from '../characters/plain';
import {ArmPose, Pose} from '../characters/types';
import {AnimaticData, Final} from '../v3/Animatic';
import {Element, FinalDefs, FinalLook} from '../v3/kit';
import {Finish7} from '../v3/fin007';

export const D007 = raw as unknown as AnimaticData;
export const Step2A: React.FC = () => <Final data={D007} lips={null} />;

const WIDE: Cam = {x: 990, y: 560, zoom: 1.05}, ASK: Cam = {x: 1070, y: 610, zoom: 1.3}, ANSWER: Cam = {x: 1230, y: 610, zoom: 1.6}, TALK: Cam = {x: 1340, y: 690, zoom: 1.5}, PAY: Cam = {x: 1090, y: 690, zoom: 1.34};
const cam = (t: number): Cam => t < 634.87 ? move(WIDE, ASK, t, 631.6, 633.6) : t < 636.86 ? push(ANSWER, t, 634.87, 636.86, 0.05) : move(TALK, PAY, t, 638.7, 639.6);

const asml = company('asml'), woman = anon(93, {hair: 'bun'} as any), bald = anon(91, {hair: 'none'} as any), man = anon(92, {hair: 'short'} as any);
const G = {asml: 985, woman: 1000, bald: 932, man: 962}, X = {asml0: 560, woman: 1185, bald: 1370, man: 1545};
const PAYT = 639.55, DROP = 639.8;
const armAt = (wx: number, wy: number, c: {x: number; y: number; s: number}, side: 'L' | 'R', profile = false): ArmPose => {
  const [lx, ly] = toLocal(wx, wy, c); return reachTo(side === 'L' ? 402 - lx : lx, ly, {profile, hand: 'fist', over: false});
};
const Shadow: React.FC<{x: number; y: number}> = ({x, y}) => <ellipse cx={x} cy={y + 4} rx={92} ry={15} fill="#2a2320" opacity={0.28} />;

const Scene: React.FC<{t: number}> = ({t}) => {
  const w = walkPath(t, 631.0, 4, {rate: 1.9}), ax = X.asml0 + w.adv, end = X.asml0 + 320;
  // the bucket: at his side, then held out; its weight answers the money
  const ask = seg(t, 633.0, 633.5) , dip = t > DROP + 0.18 ? 24 * (1 - Math.exp(-9 * (t - DROP - 0.18)) * Math.cos(16 * (t - DROP - 0.18))) : 0;
  const hx = lerp(ax + 48, end + 108, ask), hy = lerp(800 + w.bodyDy, 770, ask) + dip;
  const aBody = w.bodyDy + (w.walking ? 0 : breath(t, 0)) + dip * 0.15;
  const aPose: Pose = {...w.arms, R: armAt(hx, hy - aBody, {x: ax, y: G.asml, s: 1}, 'R', true), lean: w.lean + 5 * ask * (1 - 0.6 * seg(t, 634.9, 635.4)) + dip * 0.12};
  const bucketY = hy + 165; // size 0.75: the handle is 165 px above the bottom
  // the woman: arms crossed, answers, listens to her colleague, gives in, pays
  const wPose0 = t < 636.95 ? mixPose('idle', 'crossed', seg(t, 632.9, 633.4)) : mixPose('crossed', 'idle', seg(t, 638.75, 639.05));
  const wBody = breath(t, 2), payU = seg(t, 639.0, PAYT), back = seg(t, DROP + 0.1, DROP + 0.5);
  const mx = hx + 24, my = hy - 34; // her hand over the bucket
  const wPose: Pose = payU > 0 ? mixPose({...wPose0}, {...wPose0, L: armAt(mx, my, {x: X.woman, y: G.woman, s: 0.97}, 'L')}, payU * (1 - back)) : wPose0;
  const cu = clamp((t - DROP) / 0.18), cashY = t < DROP ? my + 52 : lerp(my + 52, bucketY - 40, cu * cu);
  const handX = lerp(X.woman - 78, mx, payU), cashShown = t > 639.12;
  // her colleague talks the others into it
  const m = perform(t, [{t: 636.9, pose: 'explain', hold: 1.3}]);
  const b = perform(t, [{t: 638.0, pose: 'shrug', hold: 0.8}]);
  const nod = 5 * Math.max(0, Math.sin(2 * Math.PI * 1.6 * (t - 638.2))) * (t > 638.2 && t < 639.4 ? 1 : 0);
  return (
    <>
      <Layer depth={0.92}>
        <image href={staticFile('v3/review_D2.png')} x={-150} y={-84} width={2220} height={1249} />
        {/* the company's name is on its wall */}
        <g transform="translate(1302 250) rotate(-5) skewY(-4)"><rect x={-165} y={-52} width={330} height={104} rx={10} fill="#1d1d1f" opacity={0.25} transform="translate(7 9)" /><rect x={-165} y={-52} width={330} height={104} rx={10} fill="#fffdf6" stroke="#17181c" strokeWidth={6} /><text y={25} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={800} fontSize={70} fill="#0b5ed7">PHILIPS</text></g>
      </Layer>
      <Layer>
        <Shadow x={X.bald} y={G.bald} /><Shadow x={X.man} y={G.man} /><Shadow x={ax} y={G.asml} /><Shadow x={X.woman} y={G.woman} />
        <Character def={bald} x={X.bald} y={G.bald} scale={0.92} turn={keys(t, [[634.9, -0.6], [635.2, -0.7], [636.9, -0.6], [637.2, 0.6], [639.2, 0.6], [639.5, -0.6]])} look={keys(t, [[634.9, -0.7], [636.9, -0.7], [637.1, 0.9], [639.2, 0.9], [639.4, -0.9]])}
          pose={b.pose} tilt={b.tilt} headDy={b.headDy} bodyDy={breath(t, 4)} expr={t < 634.99 ? 'blase' : t < 638 ? 'skeptic' : 'neutral'} blink={blink(t, 5)} prop={null} />
        <Character def={man} x={X.man} y={G.man} scale={0.95} turn={-0.6} look={-0.8} pose={m.pose} tilt={m.tilt} headDy={m.headDy} bodyDy={breath(t, 5)} expr={t < 636.9 ? 'blase' : 'happy'} blink={blink(t, 6)} prop={null} />
        <Character def={asml} x={ax} y={G.asml} scale={1} view="profile" pose={aPose} feet={w.feet} narrow={w.narrow} bodyDy={aBody} headDy={w.headDy} tilt={w.tilt + 4 * seg(t, 635.2, 635.7) - 7 * seg(t, DROP + 0.2, DROP + 0.5)} prop={null} />
        <Character def={woman} x={X.woman} y={G.woman} scale={0.97} turn={keys(t, [[636.9, -0.6], [637.2, 0.6], [638.7, 0.6], [639, -0.6]])} look={keys(t, [[633.4, -0.8], [636.9, -0.8], [637.05, 0.9], [638.6, 0.9], [638.8, -0.9]])}
          pose={wPose} tilt={keys(t, [[634.9, 0], [635.3, 5], [636.5, 5], [636.9, 0], [638.5, 0], [638.9, -4]])} headDy={nod} bodyDy={wBody + 5 * Math.sin(Math.PI * clamp((t - 638.6) / 0.5))} expr={t < 633 ? 'neutral' : t < 636.9 ? 'skeptic' : 'blase'} blink={blink(t, 7)} prop={null} />
        {cashShown && <Element e={{t: 'cashb', x: 0, y: 0, at: 639.12, anim: 'fade', dur: 0.1, w: 200, mv: [[600, 0, 0, 0, 0.44]]} as any} t={t} ox={lerp(handX, hx - 14, cu)} oy={t < DROP ? lerp(845, my + 52, payU) : cashY + dip * 0} />}
        <Element e={{t: 'bucket', x: 0, y: 0, at: 600, anim: 'none', size: 0.75} as any} t={t} ox={hx} oy={bucketY} />
        <Element e={{t: 'qb', x: 0, y: 0, at: 633.51, until: 634.87, text: 'One last time?', dash: true, size: 46, anim: 'fade', dur: 0.15} as any} t={t} ox={1000} oy={425} />
        {t >= 634.87 && <Element e={{t: 'qb', x: 0, y: 0, at: 634.95, until: 636.6, text: "That's what you said\nlast time.", dash: true, size: 40, anim: 'fade', dur: 0.15} as any} t={t} ox={1365} oy={405} />}
      </Layer>
    </>
  );
};

export const Step2N: React.FC = () => {
  const t = useCurrentFrame() / 30;
  return (
    <AbsoluteFill style={{background: '#111'}}>
      <Img src={staticFile('v3/review_D2.png')} style={{display: 'none'}} />
      <FinalLook.Provider value={true}><Finish7.Provider value={true}><CharacterLook.Provider value="sticker3">
        <Camera cam={cam(t)}><FinalDefs /><Scene t={t} /></Camera>
      </CharacterLook.Provider></Finish7.Provider></FinalLook.Provider>
    </AbsoluteFill>
  );
};
