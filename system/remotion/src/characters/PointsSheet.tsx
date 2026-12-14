// Session 15 check sheet for points 5–9: views, body positions, two-hand actions, variants, comic symbols.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Character} from './Character';
import {byId} from './cast';
import {counting, handshake, jump, runPath, seated, seatHeight, shakeGap, signing, typing} from './actions';
import {Chair, Desk, Lectern} from './sets';

const label: React.CSSProperties = {fontFamily: 'Arial, sans-serif', fontSize: 20, fill: '#555'} as any;
const Lbl: React.FC<{x: number; y: number; s: string}> = ({x, y, s}) => <text x={x} y={y} textAnchor="middle" style={label as any}>{s}</text>;

export const PointsSheet: React.FC = () => {
  const S = 0.42, t = 1.37;
  const r1 = 250, r2 = 520, r3 = 790, r4 = 1040;
  const inv = byId('investor'), ceo = byId('ceo'), fo = byId('founder'), mu = byId('elon-musk'), jo = byId('journalist');
  const run = runPath(t, 0, 20), jp = jump(0.5, 0);
  const cnt = counting(t);
  const gap = shakeGap(S);
  return (
    <AbsoluteFill style={{background: '#fbf7ef'}}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <text x={24} y={34} style={{...label, fontSize: 26, fill: '#222', fontWeight: 700} as any}>Session 15 · points 5–9 (views, positions, actions, variants, symbols)</text>
        {/* row 1: views */}
        {[['front', inv, false], ['profile', inv, false], ['back', inv, false], ['profile', mu, true], ['back', jo, false], ['profile', fo, false], ['back', fo, false], ['profile', jo, true]].map(([v, d, f], i) => (
          <g key={i}><Character def={d as any} view={v as any} flip={f as boolean} x={120 + i * 230} y={r1} scale={S} prop={null} expr={i === 3 ? 'smug' : undefined} />
            <Lbl x={120 + i * 230} y={r1 + 26} s={`${(d as any).id} · ${v}`} /></g>
        ))}
        {/* row 2: positions */}
        <Character def={ceo} x={150} y={r2} scale={S} bodyDy={seated().bodyDy} pose={typing(t)} prop={null} expr="neutral" />
        <Desk x={150} y={r2} scale={S} laptop /><Lbl x={150} y={r2 + 26} s="desk · typing" />
        <Chair x={410} y={r2} scale={S} seat={seatHeight(S)} />
        <Character def={inv} view="profile" x={420} y={r2} scale={S} {...seated()} prop={null} expr="blase" /><Lbl x={420} y={r2 + 26} s="seated (profile)" />
        <Character def={fo} x={660} y={r2} scale={S} pose="lectern" prop={null} expr="happy" talk={0.6} />
        <Lectern x={660} y={r2} scale={S} /><Lbl x={660} y={r2 + 26} s="lectern + mic" />
        <Character def={mu} view="profile" x={900} y={r2} scale={S} feet={run.feet} bodyDy={run.bodyDy} pose={run.arms} tilt={run.tilt} prop={null} expr="worried" /><Lbl x={900} y={r2 + 26} s="run" />
        <Character def={fo} x={1130} y={r2 + jp.dy * S} scale={S} feet={jp.feet} bodyDy={jp.bodyDy} pose={jp.pose} prop={null} expr="laugh" /><Lbl x={1130} y={r2 + 26} s="jump" />
        <Character def={ceo} x={1400} y={r2} scale={S} bodyDy={seated().bodyDy} pose={signing(t, 0)} prop="pen" expr="smug" />
        <Desk x={1400} y={r2} scale={S} papers /><Lbl x={1400} y={r2 + 26} s="signing" />
        <Character def={inv} x={1680} y={r2} scale={S} pose={cnt.pose} prop={cnt.flick >= 0 ? 'note' : null} propL="banknotes" expr="greedy" /><Lbl x={1680} y={r2 + 26} s="counting notes" />
        {/* row 3: handshake (profile, face to face) + variants */}
        <Character def={ceo} view="profile" x={300 - gap / 2} y={r3} scale={S} pose={handshake(1, 0)} prop={null} expr="happy" />
        <Character def={inv} view="profile" flip x={300 + gap / 2} y={r3} scale={S} pose={handshake(1, 0)} prop={null} expr="smug" /><Lbl x={300} y={r3 + 26} s="handshake (profile)" />
        {[['ceo', undefined], ['ceo', '2002'], ['ceo', 'evening'], ['founder', undefined], ['founder', '2002'], ['founder', 'evening'], ['investor', 'evening']].map(([id, v], i) => (
          <g key={i}><Character def={byId(id as string, v as any)} x={620 + i * 190} y={r3} scale={S} prop={null} /><Lbl x={620 + i * 190} y={r3 + 26} s={`${id}${v ? ' @' + v : ''}`} /></g>
        ))}
        {/* row 4: symbols */}
        {([['greedy', 'dollar eyes', []], ['worried', 'sweat', [{kind: 'sweat', t: 0.5}]], ['surprised', 'question', [{kind: 'question', t: 1}]], ['angry', 'anger steam', [{kind: 'anger', t: 0.3}]], ['sad', 'stars', [{kind: 'stars', t: 1}]], ['happy', 'idea', [{kind: 'idea', t: 1}]], ['surprised', 'exclaim', [{kind: 'exclaim', t: 1}]]] as any[]).map(([e, s, fx], i) => (
          <g key={i}><Character def={i % 2 ? fo : inv} x={170 + i * 260} y={r4} scale={S} prop={null} expr={e} fx={fx} flip={i === 2} /><Lbl x={170 + i * 260} y={r4 + 26} s={s} /></g>
        ))}
      </svg>
    </AbsoluteFill>
  );
};
