// One character, assembled from its parts. Use it inside a scene <svg> (it returns a <g>),
// or standalone with <CharacterSvg>. Everything that moves is a prop, so any timeline can drive it.
import React from 'react';
import {FEET, NECK} from './style';
import {Arm, armGeom, CrossedArms, Face, FeetState, LipShape, hairLayers, Head, Legs, Outfit, PROPS} from './parts';
import {resolveExpr, resolvePose} from './library';
import {CharacterDef, Expr, ExprName, Pose, PoseName, PropName} from './types';

export type CharacterProps = {
  def: CharacterDef;
  x?: number; // feet position in the scene
  y?: number;
  scale?: number; // 1 = 600 units tall (≈ 55 % of a 1080p frame)
  flip?: boolean; // face the other way
  pose?: PoseName | Pose;
  expr?: ExprName | Expr;
  blink?: number; // 1 open … 0 closed
  talk?: number; // mouth opening 0…1 (speech), over the expression's mouth
  lip?: LipShape; // mouth shape while speaking (from lipsync data): o open, w wide, r round, c closed
  zoom?: number; // camera zoom on this shot (for constant line weight)
  lineK?: number; // override the line factor (sheets use 1)
  turn?: number; // −1…1: face features slide toward the side (three-quarter feel)
  look?: number; // −1…1 pupils
  tilt?: number; // head rotation, degrees
  headDy?: number;
  bodyDy?: number; // bob / breathing
  legs?: [number, number]; // leg angles, outward + (static poses)
  feet?: FeetState; // foot offsets from rest [dx, lift] (walk(): planted feet)
  showFeet?: boolean;
  narrow?: number; // 0…1, from walkPath(): legs in near-profile while walking
  prop?: PropName | null; // held in the right hand (or prop_hand)
  propHand?: 'L' | 'R';
  shadow?: boolean;
};

// Lines stay close to their reference on-screen weight (scale 1.15, zoom 1) whatever the shot size;
// exponent < 1 so small far-away figures do not get heavy outlines.
export const LINE = {ref: 1.15, exp: 0.8};
export const lineFactor = (effective: number) => Math.pow(LINE.ref / Math.max(0.05, effective), LINE.exp);

export const Character: React.FC<CharacterProps> = (p) => {
  const {def, x = FEET[0], y = FEET[1], scale = 1, flip = false} = p;
  const pose = resolvePose(p.pose);
  const ex = resolveExpr(p.expr ?? def.default_expr);
  const hair = hairLayers(def.hair.style, def.hair.color, def.accent);
  const bodyDy = p.bodyDy ?? 0;
  const lean = pose.lean ?? 0;
  const propName = p.prop === undefined ? def.default_prop : p.prop;
  const ph = p.propHand ?? 'R';
  const g = armGeom(ph, pose[ph], bodyDy);
  const prop = propName ? <g transform={`translate(${g.hand[0]} ${g.hand[1]})`}>{PROPS[propName]}</g> : null;
  const arm = (side: 'L' | 'R') => <Arm side={side} p={pose[side]} lift={bodyDy} />;
  const behind = (s: 'L' | 'R') => !pose.crossed && pose[s].behind;
  const over = (s: 'L' | 'R') => !pose.crossed && pose[s].over;
  const mid = (s: 'L' | 'R') => !pose.crossed && !pose[s].behind && !pose[s].over;
  const m = `translate(${x - FEET[0] * scale * (flip ? -1 : 1)} ${y - FEET[1] * scale}) scale(${flip ? -scale : scale} ${scale})`;
  return (
    <g transform={m} style={{['--lk' as any]: p.lineK ?? lineFactor(scale * (p.zoom ?? 1))}}>
      {p.shadow !== false && <ellipse cx={200} cy={556} rx={70} ry={9} fill="#000" opacity={0.08} />}
      <Legs lift={bodyDy} feet={p.feet} angles={p.legs} showFeet={p.showFeet} narrow={p.narrow} />
      <g transform={`translate(0 ${bodyDy}) rotate(${lean} 200 446)`}>
        {hair.back && <g transform={`rotate(${p.tilt ?? 0} ${NECK[0]} ${NECK[1]}) translate(0 ${p.headDy ?? 0})`}>{hair.back}</g>}
        {behind('L') && arm('L')}{behind('R') && arm('R')}
        <Outfit o={def.outfit} accent={def.accent} />
        {mid('L') && arm('L')}{mid('R') && arm('R')}
        {pose.crossed && <CrossedArms color={def.outfit.color} />}
        {!over(ph) && prop}
        <g transform={`rotate(${p.tilt ?? 0} ${NECK[0]} ${NECK[1]}) translate(0 ${p.headDy ?? 0})`}>
          <Head shape={def.head} skin={def.skin} />
          {hair.front}
          <Face def={def} s={{eyes: ex.eyes, brows: ex.brows, mouth: ex.mouth, blink: p.blink ?? 1, talk: p.talk ?? 0, lip: p.lip, turn: p.turn ?? 0, look: p.look ?? 0}} />
        </g>
        {over(ph) && prop}
        {over('L') && arm('L')}{over('R') && arm('R')}
      </g>
    </g>
  );
};

export const CharacterSvg: React.FC<CharacterProps & {width?: number; height?: number}> = ({width = 400, height = 600, ...p}) => (
  <svg viewBox="0 0 400 600" width={width} height={height}><Character {...p} /></svg>
);
