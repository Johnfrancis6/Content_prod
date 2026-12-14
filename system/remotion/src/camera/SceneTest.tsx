// Session 15 test scene (40 s, 10 shots): "the round". Office: the investor walks in (profile), the banker types
// at his desk; six real 002 voice lines (internal test), lip-sync, gestures with holds, an insert on counting notes,
// close-ups with comic symbols, a push-in with a hold after the impact line, a whip pan to the evening (variants,
// audience seen from the back, seated profile), stand up and walk out with a follow pan.
// Rendered twice: characters at 30 i/s (smooth) and "on twos" (15 i/s); the camera stays at 30 i/s.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Character} from '../characters/Character';
import {byId, extra} from '../characters/cast';
import {Beat, blink, breath, lipsAt, perform, seg, walkPath} from '../characters/anim';
import {counting, seated, seatHeight, typing} from '../characters/actions';
import {Chair, Desk, Lectern} from '../characters/sets';
import {POSES} from '../characters/library';
import {useLips} from '../characters/useLips';
import {Pose} from '../characters/types';
import {Camera, Layer, Shot, actTime, edit, frame, move, push, shake, twoShot} from './camera';

export const SCENE_TEST_FRAMES = 1200;
const FLOOR = 900, X0 = 3400; // office at x 0…1920, evening stage at X0…X0+1920
const INV_X = 600, BAN_X = 1300, S = 1;
const LINES = [
  {id: 'L10.01.03', at: 5.7, who: 'inv'}, {id: 'L10.01.04', at: 9.8, who: 'ban'}, {id: 'L10.02.01', at: 19.0, who: 'inv'},
  {id: 'L10.02.02', at: 23.2, who: 'ban'}, {id: 'L10.02.03', at: 27.0, who: 'inv'}, {id: 'L10.02.04', at: 31.6, who: 'ban'},
] as const;
// stage positions
const LEC_X = X0 + 1080, SEAT_X = X0 + 420, ES = 0.9;

const SHOTS: Shot[] = [
  {id: '1 wide office', from: 0, size: 'wide', cam: (t) => push({x: 960, y: 540, zoom: 1}, t, 0, 5.3, 0.05)},
  {id: '2 medium investor', from: 5.3, size: 'medium', cam: (t) => push(frame('medium', INV_X, FLOOR, S, 140), t, 5.3, 9.6, 0.05)},
  {id: '3 medium banker', from: 9.6, size: 'medium', cam: () => frame('medium', BAN_X, FLOOR, S, -140)},
  {id: '4 insert notes', from: 13.0, size: 'insert', cam: (t) => push({x: BAN_X - 10, y: 752, zoom: 3.2}, t, 13, 16, 0.06)},
  {id: '5 two-shot', from: 16.0, cam: () => twoShot(INV_X, BAN_X, FLOOR, S)},
  {id: '6 close investor', from: 18.8, size: 'close', cam: (t) => push(frame('close', INV_X, FLOOR, S, 60), t, 18.8, 23, 0.08)},
  {id: '7 close banker', from: 23.0, size: 'close', cam: () => frame('close', BAN_X, FLOOR, S, -60)},
  {id: '8 push on the impact', from: 26.8, cam: (t) => shake(push(twoShot(INV_X, BAN_X, FLOOR, S), t, 26.8, 29.6, 0.14), t, 29.5, 9)},
  {id: '9 wide evening (whip)', from: 31.0, size: 'wide', trans: 'whip', cam: (t) => push({x: X0 + 960, y: 540, zoom: 1}, t, 31, 35.2, 0.06)},
  {id: '10 follow the investor', from: 35.2, size: 'medium', cam: (t) => move(frame('medium', SEAT_X, FLOOR, ES, 160), frame('medium', SEAT_X + 5 * 80 * ES, FLOOR, ES, 160), t, 36.9, 39.6)},
];

const INV_BEATS: Beat[] = [{t: 5.9, pose: 'explain', hold: 1.5}, {t: 27.1, pose: 'crossed', hold: 2.8}];
const BAN_BEATS: Beat[] = [{t: 10.2, pose: 'present', hold: 1.2}, {t: 16.3, pose: 'wide', hold: 1.0}];
const BAN_EVE: Beat[] = [{t: 32.0, pose: 'present', hold: 0.8}, {t: 33.9, pose: 'wide', hold: 1.0}];
// profile walk: arms swing opposite (near arm forward when the far one goes back), elbows bend on the forward swing
const profileArms = (c: number): Pose => ({L: {a: 28 * c, b: -(12 + 16 * Math.max(0, -c)), hand: 'fist'}, R: {a: 28 * c, b: 12 + 16 * Math.max(0, c), hand: 'fist'}});

const OfficeBack: React.FC = () => (
  <>
    <Layer depth={0.55}>{/* skyline seen through the window: parallax */}
      <rect x={-1200} y={-600} width={4400} height={2000} fill="#bfe3f5" />
      {[[-100, 380], [120, 300], [330, 420], [520, 260], [760, 360], [980, 300], [1200, 400], [1420, 280], [1650, 340], [1880, 300]].map(([x, h], i) => <rect key={i} x={x} y={700 - h} width={190} height={h + 400} fill={i % 2 ? '#8fb3d9' : '#a9c6e6'} stroke="#161616" strokeWidth={5} />)}
    </Layer>
    <Layer>
      <path d="M-1400 -600 H3400 V900 H-1400Z M360 150 H1060 V600 H360Z" fill="#fbf3e4" fillRule="evenodd" />
      <rect x={360} y={150} width={700} height={450} fill="none" stroke="#161616" strokeWidth={10} /><path d="M710 150 V600 M360 375 H1060" stroke="#161616" strokeWidth={7} />
      <rect x={1460} y={260} width={240} height={170} fill="#fff" stroke="#161616" strokeWidth={8} /><path d="M1490 400 L1550 370 L1600 380 L1670 290" fill="none" stroke="#2f9e5a" strokeWidth={9} strokeLinecap="round" />
      <rect x={-1400} y={FLOOR - 20} width={4800} height={900} fill="#efe2c8" /><path d={`M-1400 ${FLOOR - 20} H3400`} stroke="#161616" strokeWidth={7} />
    </Layer>
  </>
);
const StageBack: React.FC = () => (
  <Layer>
    <rect x={X0 - 2000} y={-600} width={5000} height={1600} fill="#c0392b" />
    {Array.from({length: 30}, (_, i) => <path key={i} d={`M${X0 - 1960 + i * 170} -600 V${FLOOR - 20}`} stroke="#922b21" strokeWidth={10} />)}
    <ellipse cx={LEC_X} cy={FLOOR - 300} rx={330} ry={520} fill="#ffe9a8" opacity={0.35} />
    <rect x={X0 - 2000} y={FLOOR - 20} width={5000} height={900} fill="#d9a066" /><path d={`M${X0 - 2000} ${FLOOR - 20} H${X0 + 3000}`} stroke="#161616" strokeWidth={7} />
  </Layer>
);

export const SceneTest: React.FC<{onTwos?: boolean}> = ({onTwos = false}) => {
  const f = useCurrentFrame();
  const tc = f / 30; // camera time (always smooth)
  const t = actTime(f, 30, onTwos); // acting time
  const lips = LINES.map((l) => useLips(`chartest/${l.id}.lips.json`));
  const mouth = (who: string) => {
    for (let i = 0; i < LINES.length; i++) if (LINES[i].who === who && lips[i] && t >= LINES[i].at && t < LINES[i].at + lips[i]!.duration_s) return lipsAt(lips[i], t - LINES[i].at);
    return {talk: 0, lip: 'c' as const};
  };
  const {cam, offset, blur} = edit(SHOTS, tc);
  const inv = byId('investor'), ban = byId('ceo'), invE = byId('investor', 'evening'), banE = byId('ceo', 'evening');

  // ---- office: investor walks in (profile), then faces the banker
  const w = walkPath(t, 0.3, 9);
  const arrived = t >= 5.3;
  const ip = perform(t, INV_BEATS);
  const invExpr = t < 7.3 ? 'neutral' : t < 18.8 ? 'skeptic' : t < 20.6 ? 'skeptic' : t < 23 ? 'worried' : t < 27 ? 'suspicious' : 'angry';
  const im = mouth('inv'), bm = mouth('ban');
  // ---- banker: types, looks up, explains, counts notes (insert), ends wide; smug, then dollar eyes
  const counts = t >= 12.9 && t < 16.1;
  const cnt = counting(t);
  const bp = perform(t, BAN_BEATS, POSES.type);
  const banPose = t < 3.6 ? typing(t) : counts ? cnt.pose : bp.pose;
  const banExpr = t < 3.6 ? 'neutral' : t < 23 ? 'neutral' : t < 25.4 ? 'smug' : 'greedy';
  // ---- evening: banker at the lectern; investor seated in profile, gets an idea, stands up, walks out right
  const ep = perform(t, BAN_EVE, 'lectern');
  const up = seg(t, 36.1, 36.5);
  const w2 = walkPath(t, 36.7, 5);
  const fade = interpolate(tc, [39.4, 40], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{background: '#161616'}}>
      {LINES.map((l) => <Sequence key={l.id} from={Math.round(l.at * 30)}><Audio src={staticFile(`chartest/${l.id}.wav`)} /></Sequence>)}
      <AbsoluteFill style={{opacity: fade}}>
        <Camera cam={cam} offset={offset} blur={blur}>
          {cam.x < X0 - 400 ? <OfficeBack /> : <StageBack />}
          <Layer>
            {cam.x < X0 - 400 ? <>
              <Character def={ban} x={BAN_X} y={FLOOR} scale={S} flip turn={t < 3.6 ? 0 : 0.45} look={t < 3.6 ? 0 : 1}
                bodyDy={seated().bodyDy + breath(t, 1)} pose={banPose} tilt={bp.tilt} headDy={bp.headDy} expr={banExpr}
                prop={counts && cnt.flick >= 0 ? 'note' : null} propL={counts ? 'banknotes' : null} talk={bm.talk} lip={bm.lip} blink={blink(t, 5, [3.7])} />
              <Desk x={BAN_X} y={FLOOR} scale={S} laptop={!counts} />
              <Character def={inv} x={-120 + w.adv * S} y={FLOOR} scale={S} view={arrived ? 'front' : 'profile'} turn={0.5} prop={null}
                feet={w.feet} narrow={w.narrow} bodyDy={w.bodyDy + (w.walking ? 0 : breath(t))}
                pose={arrived ? ip.pose : {...profileArms(w.walking ? Math.cos(2 * Math.PI * (0.3 + ((t - 0.3) * 1.9) / 2)) : 0), lean: w.lean}}
                headDy={w.headDy + ip.headDy} tilt={w.tilt + ip.tilt} expr={invExpr} talk={im.talk} lip={im.lip} blink={blink(t, 2)}
                fx={[{kind: 'question', t: t - 8.0, until: 1.4}, {kind: 'sweat', t: t - 20.8, until: 2.2}, {kind: 'anger', t: t - 28.4, until: 2.4}]} />
            </> : <>
              <Character def={banE} x={LEC_X} y={FLOOR} scale={ES} pose={ep.pose} tilt={ep.tilt} headDy={ep.headDy} expr={t < 34.6 ? 'happy' : 'smug'} talk={bm.talk} lip={bm.lip} blink={blink(t, 5)} bodyDy={breath(t, 1)} turn={-0.3} look={-0.5} />
              <Lectern x={LEC_X} y={FLOOR} scale={ES} />
              {t < 36.7 && <Chair x={SEAT_X - 6} y={FLOOR} scale={ES} seat={seatHeight(ES)} />}
              <Character def={invE} view="profile" x={SEAT_X + w2.adv * ES} y={FLOOR} scale={ES} prop={null}
                bodyDy={t < 36.1 ? seated().bodyDy + breath(t) : t < 36.7 ? 52 * (1 - up) - 8 * Math.sin(Math.PI * up) : w2.bodyDy}
                feet={t < 36.7 ? {L: [60 * (1 - up), 0], R: [48 * (1 - up), 0]} : w2.feet}
                pose={t < 35.4 ? 'idle' : t < 36.7 ? 'think' : {...profileArms(w2.walking ? Math.cos(2 * Math.PI * (0.3 + ((t - 36.7) * 1.9) / 2)) : 0), lean: w2.lean}}
                headDy={w2.headDy} tilt={w2.tilt} expr={t < 35.5 ? 'skeptic' : 'smug'} blink={blink(t, 3)} fx={[{kind: 'idea', t: t - 35.6, until: 1.0}]} />
            </>}
          </Layer>
          {cam.x >= X0 - 400 && <Layer depth={1.25}>{/* audience in the foreground, seen from the back */}
            {[0, 1, 2, 3, 4, 5].map((i) => <Character key={i} def={extra(10 + i)} view="back" x={X0 + 120 + i * 330} y={FLOOR + 520} scale={1.05} prop={null} bodyDy={breath(t, i)} shadow={false} />)}
          </Layer>}
        </Camera>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
