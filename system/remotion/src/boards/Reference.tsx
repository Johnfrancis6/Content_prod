import React from 'react';
import {AbsoluteFill} from 'remotion';
import {STYLES, StyleCtx, Style} from '../lib/style';
import {Character, Pose, Mouth, Brows} from '../components/Character';
import {Workshop, Veil} from '../components/Workshop';
import {Timeline, OrgChart, DocHighlight} from '../components/StoryGraphics';
import {Bubble} from '../components/Bubble';

// One reference image per direction (D-42): character base, background, story graphics, document.
// Demo labels and fake fact ids only.
const Cell: React.FC<{s: Style; x: number; y: number; label: string; children: React.ReactNode}> = ({s, x, y, label, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 930, height: 523, borderRadius: 10, overflow: 'hidden', background: s.wall}}>
    <StyleCtx.Provider value={s}>
      <svg viewBox="0 0 1920 1080" width="100%" height="100%">{children}</svg>
    </StyleCtx.Provider>
    <div style={{position: 'absolute', left: 14, bottom: 10, fontFamily: 'Inter', fontSize: 18, color: '#fff', background: '#0008', padding: '3px 10px', borderRadius: 6}}>{label}</div>
  </div>
);

export const Reference: React.FC<{styleId: Style['id']}> = ({styleId}) => {
  const s = STYLES[styleId];
  const cast: [Pose, Mouth, Brows][] = [['idle', 'smile', 'neutral'], ['point', 'talk', 'raised'], ['shrug', 'o', 'worried'], ['hips', 'frown', 'angry'], ['think', 'flat', 'skeptic']];
  return (
    <AbsoluteFill style={{background: '#f4f4f2'}}>
      <Cell s={s} x={20} y={14} label="Characters: cast v2 line · 5 poses · mouths · brows · bubbles">
        <rect width={1920} height={1080} fill={s.wall} />
        {cast.map(([p, m, b], i) => <Character key={i} id={`r${i}`} x={230 + i * 365} ground={1000} scale={0.72} pose={p} mouth={m} brows={b} />)}
        <Bubble kind="speech" x={420} y={60} w={460} h={150} tail={[560, 300]} text="We doubled the line." size={38} />
        <Bubble kind="thought" x={1380} y={50} w={330} h={150} tail={[1640, 300]} text="Too fast?" size={44} />
      </Cell>
      <Cell s={s} x={970} y={14} label="Set: code stand-in for the Gemini background · silent beat (lamp dims)">
        <rect width={1920} height={1080} fill="#111" />
        <g transform="translate(0 270) scale(0.5)"><Workshop lamp={1} lampX={640} /></g>
        <g transform="translate(960 270) scale(0.5)"><Workshop lamp={0.5} lampX={640} /><Veil amount={0.3} /></g>
        <line x1={960} y1={270} x2={960} y2={810} stroke="#fff" strokeWidth={6} />
      </Cell>
      <Cell s={s} x={20} y={543} label="Story graphics (D-37): timeline · org chart · accent = figures only">
        <rect width={1920} height={1080} fill={s.wall} />
        <Timeline x={120} y={200} w={1680} progress={1} events={[
          {date: '2016', label: 'garage start', fact: 'F-DEMO-10', mood: 'neutral'},
          {date: '2019', label: 'first factory', fact: 'F-DEMO-11', mood: 'up'},
          {date: '2021', label: 'second factory', fact: 'F-DEMO-12', mood: 'up'},
          {date: '2023', label: 'loan due', fact: 'F-DEMO-13', mood: 'down'},
        ]} />
        <OrgChart x={260} y={450} w={1400} nodes={[
          {id: 'ceo', label: 'Founder', role: 'chief executive'},
          {id: 'ops', label: 'Operations', role: 'two factories', parent: 'ceo', highlight: true},
          {id: 'fin', label: 'Finance', role: 'the bank loan', parent: 'ceo'},
          {id: 'f1', label: 'Factory one', role: 'profitable', parent: 'ops'},
          {id: 'f2', label: 'Factory two', role: 'over budget', parent: 'ops'},
        ]} />
      </Cell>
      <Cell s={s} x={970} y={543} label="Real document: key passage in the accent colour · source on screen">
        <rect width={1920} height={1080} fill={s.wallShade} />
        <DocHighlight x={460} y={80} w={1000} h={900} lines={16} highlight={[6, 8]} progress={1} source="Source: demo page, not a real filing" />
      </Cell>
    </AbsoluteFill>
  );
};
