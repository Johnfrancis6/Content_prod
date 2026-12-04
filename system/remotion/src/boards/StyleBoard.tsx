import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, Easing} from 'remotion';
import {STYLES, Style, StyleCtx} from '../lib/style';
import {Character, Mouth, Pose, Brows} from '../components/Character';
import {Workshop, Veil} from '../components/Workshop';
import {GrowthChart, GrowthChartProps} from '../components/GrowthChart';
import {Bubble} from '../components/Bubble';
import {handRect} from '../lib/geom';

// Demo data for the boards only. Invented values, fake fact ids: never published.
export const DEMO = {
  question: 'Why did the second factory almost sink the company?',
  chart: {
    label: 'Yearly revenue (demo data)',
    unit: {prefix: '$', suffix: 'M', divisor: 1e6, decimals: 0},
    points: [
      {x: '2016', y: {value: 4e6, fact: 'F-DEMO-01'}},
      {x: '2018', y: {value: 19e6, fact: 'F-DEMO-02'}},
      {x: '2020', y: {value: 62e6, fact: 'F-DEMO-03'}},
      {x: '2022', y: {value: 171e6, fact: 'F-DEMO-04'}},
      {x: '2024', y: {value: 412e6, fact: 'F-DEMO-05'}},
    ],
    counter: {value: 412e6, fact: 'F-DEMO-05'},
    source: 'Source: demo values, not a real filing',
  } as Omit<GrowthChartProps, 'progress' | 'box'>,
};

export const BOARD_FRAMES = {talk: 96, silence: 200, total: 210};

const TALK: Mouth[] = ['talk', 'smile', 'o', 'talk', 'flat', 'talk', 'grin', 'talk'];

// One scene, frame passed explicitly so a sheet can show several moments side by side.
export const Scene: React.FC<{style: Style; t: number}> = ({style: s, t}) => {
  const silent = t >= 118; // D-40: from here no voice, no text; the picture carries the beat
  const out = interpolate(t, [104, 118], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const titleIn = interpolate(t, [0, 14], [0, 1], {extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  const progress = interpolate(t, [18, 96], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  // silence: slow push-in on the character and the coin, lamp dims
  const push = interpolate(t, [118, 210], [1, 1.12], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.sin)});
  const lamp = interpolate(t, [118, 200], [1, 0.55], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const veil = s.light ? interpolate(t, [118, 200], [0, 0.32], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) : interpolate(t, [118, 200], [0, 0.14], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  const pose: Pose = silent ? 'think' : t > 20 ? 'point' : 'idle';
  const mouth: Mouth = silent ? 'flat' : t < 96 ? TALK[Math.floor(t / 5) % TALK.length] : 'smile';
  const brows: Brows = silent ? 'worried' : 'raised';
  const blink = [40, 41, 42, 150, 151, 152].includes(t);
  const look = silent ? -1 : 0.6;
  const tilt = silent ? interpolate(t, [118, 140], [0, -6], {extrapolateRight: 'clamp'}) : Math.sin(t * 0.08) * 1.5;
  const bob = Math.sin(t * 0.1) * 3;
  const caps = s.titleCase === 'uppercase';

  return (
    <StyleCtx.Provider value={s}>
      <svg viewBox="0 0 1920 1080" width="100%" height="100%" style={{display: 'block'}}>
        <g transform={`translate(560 640) scale(${push}) translate(-560 -640)`}>
          <Workshop lamp={lamp} lampX={640} />
          <Character id={`hero-${s.id}`} x={640} ground={950} scale={0.76} pose={pose} mouth={mouth} brows={brows} blink={blink} look={look} tilt={tilt} bob={bob} />
          <Veil amount={veil} />
        </g>
        {!silent && (
          <g opacity={out}>
            <GrowthChart {...DEMO.chart} progress={progress} box={{x: 1060, y: 250, w: 780, h: 560}} />
            <Bubble kind="speech" x={650} y={215} w={400} h={140} tail={[730, 380]} text="Then the loan came due." size={25} opacity={interpolate(t, [30, 40], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} />
            <g opacity={titleIn} transform={`translate(0 ${(1 - titleIn) * -20})`}>
              <path d={handRect(60, 50, 1800, 140, s.wobble * 2, 43)} fill={s.panel} />
              <text x={100} y={142} fontSize={s.titleFont === 'Shantell Sans' ? 52 : 64} fontFamily={s.titleFont} fontWeight={s.titleWeight} fill={s.text} letterSpacing={caps ? 1 : -0.5}>
                {caps ? DEMO.question.toUpperCase() : DEMO.question}
              </text>
            </g>
          </g>
        )}
      </svg>
    </StyleCtx.Provider>
  );
};

export const StyleBoardMotion: React.FC<{styleId: Style['id']}> = ({styleId}) => {
  const t = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: STYLES[styleId].wall}}>
      <Scene style={STYLES[styleId]} t={t} />
    </AbsoluteFill>
  );
};

// Reference sheet: main frame, silence frame, palette, accent, fonts, expressions
export const StyleBoardSheet: React.FC<{styleId: Style['id']}> = ({styleId}) => {
  const s = STYLES[styleId];
  const chips: [string, string][] = [
    ['wall', s.wall],
    ['floor', s.floor],
    ['prop', s.prop],
    ['wardrobe', s.wardrobe],
    ['face', s.face],
    ['line', s.ink],
  ];
  const faces: {pose: Pose; mouth: Mouth; brows: Brows; label: string}[] = [
    {pose: 'idle', mouth: 'smile', brows: 'neutral', label: 'idle · smile'},
    {pose: 'shrug', mouth: 'o', brows: 'raised', label: 'shrug · o'},
    {pose: 'hips', mouth: 'frown', brows: 'angry', label: 'hips · frown'},
    {pose: 'think', mouth: 'flat', brows: 'skeptic', label: 'think · flat'},
  ];
  const ui = {fontFamily: s.bodyFont, fontWeight: s.bodyWeight};
  const sheetBg = '#f4f4f2';
  const sheetInk = '#1b1b1b';
  return (
    <AbsoluteFill style={{background: sheetBg, color: sheetInk, fontFamily: 'Inter'}}>
      <div style={{position: 'absolute', left: 40, top: 40, width: 1190, height: 670, overflow: 'hidden', borderRadius: 12, boxShadow: '0 2px 0 #0002'}}>
        <Scene style={s} t={BOARD_FRAMES.talk} />
      </div>
      <div style={{position: 'absolute', left: 40, top: 730, width: 533, height: 300, overflow: 'hidden', borderRadius: 10}}>
        <Scene style={s} t={BOARD_FRAMES.silence} />
      </div>
      <div style={{position: 'absolute', left: 40, top: 1038, width: 540, fontSize: 17, opacity: 0.7}}>Silence (D-40): no voice, no text, light and camera move</div>
      {/* expressions strip */}
      <div style={{position: 'absolute', left: 600, top: 730, width: 630, height: 300, borderRadius: 10, overflow: 'hidden', background: s.wall}}>
        <StyleCtx.Provider value={s}>
          <svg viewBox="0 0 1260 600" width="100%" height="100%">
            {faces.map((f, i) => (
              <g key={f.label}>
                {i === 3 && <Bubble kind="thought" x={860} y={14} w={240} h={110} tail={[1050, 175]} text="Too fast?" size={36} />}
                <Character id={`exp-${s.id}-${i}`} x={160 + i * 315} ground={590} scale={0.5} pose={f.pose} mouth={f.mouth} brows={f.brows} look={0} />
              </g>
            ))}
          </svg>
        </StyleCtx.Provider>
      </div>
      <div style={{position: 'absolute', left: 600, top: 1038, width: 640, fontSize: 17, opacity: 0.7}}>Poses and faces: {faces.map((f) => f.label).join(' / ')}</div>
      {/* right column */}
      <div style={{position: 'absolute', left: 1270, top: 40, width: 610}}>
        <div style={{fontSize: 22, letterSpacing: 2, opacity: 0.6}}>DIRECTION {s.id}</div>
        <div style={{fontFamily: s.titleFont, fontWeight: s.titleWeight, fontSize: 76, lineHeight: 1.05, textTransform: s.titleCase}}>{s.name}</div>
        <div style={{fontSize: 21, marginTop: 10, lineHeight: 1.35, opacity: 0.85}}>
          Line {s.lineW}px {s.ink} · {s.wobble ? `hand wobble ${s.wobble}px` : 'clean vector'}
          {s.misreg[0] ? ` · print offset ${s.misreg[0]}/${s.misreg[1]}px` : ''} · {s.light ? 'warm lamp cone' : 'flat daylight'}
        </div>
        <div style={{display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 24}}>
          {chips.map(([n, c]) => (
            <div key={n} style={{width: 186}}>
              <div style={{height: 64, background: c, borderRadius: 8, border: '2px solid #0002'}} />
              <div style={{fontSize: 17, marginTop: 4}}>
                {n} <span style={{opacity: 0.6}}>{c}</span>
              </div>
            </div>
          ))}
        </div>
        <div style={{marginTop: 22, display: 'flex', alignItems: 'center', gap: 18}}>
          <div style={{width: 120, height: 120, borderRadius: 60, background: s.accent, display: 'flex', alignItems: 'center', justifyContent: 'center', color: s.onAccent, fontFamily: s.titleFont, fontWeight: s.titleWeight, fontSize: 40}}>$</div>
          <div style={{fontSize: 21, lineHeight: 1.35}}>
            <b>Accent {s.accent}</b>
            <br />
            figures only: counters, curves, highlights, flows
          </div>
        </div>
        <div style={{marginTop: 26, borderTop: '2px solid #0001', paddingTop: 16}}>
          <div style={{fontSize: 17, opacity: 0.6}}>TITLE · {s.titleFont} (OFL)</div>
          <div style={{fontFamily: s.titleFont, fontWeight: s.titleWeight, fontSize: 46, lineHeight: 1.1, textTransform: s.titleCase}}>The garage years</div>
          <div style={{fontSize: 17, opacity: 0.6, marginTop: 14}}>BODY · {s.bodyFont} (OFL)</div>
          <div style={{...ui, fontSize: 28, lineHeight: 1.3}}>Revenue tripled, then the loan came due. 0123456789</div>
        </div>
        <div style={{marginTop: 18, fontSize: 18, opacity: 0.6}}>Background drawn in code for the board; in production it is a Gemini image (prompt in docs/style/).</div>
      </div>
    </AbsoluteFill>
  );
};
