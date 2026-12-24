// One character, assembled from its parts. Use it inside a scene <svg> (it returns a <g>),
// or standalone with <CharacterSvg>. Everything that moves is a prop, so any timeline can drive it.
import React, {createContext, useContext} from 'react';
import {FEET, NECK} from './style';
import {Arm, armGeom, CrossedArms, Face, FeetState, LipShape, hairLayers, Head, Legs, Outfit, PROPS} from './parts';
import {resolveExpr, resolvePose} from './library';
import {CharacterDef, Expr, ExprName, Pose, PoseName, PropName, View} from './types';
import {BackHead, ProfileHead} from './views';
import {Fx, Symbols} from './symbols';
import {CharacterLook, hashSeed, InkFilter, inkDef, inkFilterId, isRetouch, Look, RETOUCH} from './look';
import {INK_LOOK} from './palette';
import {PlainBack, PlainHead, PlainProfile} from './plain';
import {NameBadge} from './badge';
import {LogoHead} from './company';
import {BodyExtras, CariHead, about, armReach, cariDef, cariOf} from './caricature';

// The camera (src/camera/) provides its zoom here, so every character in a shot keeps its line weight
// without passing `zoom` by hand. An explicit `zoom` prop wins.
export const CameraZoom = createContext<number>(1);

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
  view?: View; // session 15: 'front' (default), 'profile' (faces +x; flip for −x), 'back'
  propL?: PropName | null; // a second prop in the left hand (two-hand actions)
  fx?: Fx[]; // comic symbols over the head (symbols.tsx)
  drawStyle?: Look; // D-112: 'sticker' (v1, default) or 'ink' (v2, from 005); else the CharacterLook context
  badge?: boolean; // name badge on the jacket (D-119): on by default for real people in look sticker3
  badgeGleam?: number; // 0…1 light sweep on the badge during a zoom
  boil?: number; // ink look only: extra noise seed step (boilSeed()); 0 = still line
};

// Lines stay close to their reference on-screen weight (scale 1.15, zoom 1) whatever the shot size;
// exponent < 1 so small far-away figures do not get heavy outlines.
export const LINE = {ref: 1.15, exp: 0.8};
export const lineFactor = (effective: number) => Math.pow(LINE.ref / Math.max(0.05, effective), LINE.exp);

// profile: near arm (R) in front, far arm (L) behind the body, both from the shoulder line's centre
const PROFILE_SHOULDER = {L: [194, 300] as [number, number], R: [214, 300] as [number, number]};

export const Character: React.FC<CharacterProps> = (p) => {
  const camZoom = useContext(CameraZoom);
  const ctxLook = useContext(CharacterLook);
  const plain = p.def.plain;
  const look: Look = plain ? 'plain' : p.drawStyle ?? ctxLook;
  const ink = look === 'ink';
  const cari = look === 'sticker3' && !p.def.logo ? cariOf(p.def) : null; // stronger caricature (study 2026-12-22)
  const def = ink ? inkDef(p.def) : cari ? cariDef(p.def) : p.def;
  const {x = FEET[0], y = FEET[1], flip = false} = p;
  const scale = (p.scale ?? 1) * (cari?.figure ?? 1); // the figure grows from the feet
  const view = p.view ?? 'front';
  const pose = resolvePose(p.pose);
  const ex = resolveExpr(p.expr ?? def.default_expr);
  const hair = (plain || def.logo) && def.hair.style === 'bald' ? {} : hairLayers(def.hair.style, def.hair.color, def.accent);
  const bodyDy = p.bodyDy ?? 0;
  const lean = pose.lean ?? 0;
  const propName = p.prop === undefined ? def.default_prop : p.prop;
  const ph = p.propHand ?? 'R';
  const sh = (s: 'L' | 'R') => (view === 'profile' ? PROFILE_SHOULDER[s] : undefined);
  const g = armGeom(ph, pose[ph], bodyDy, sh(ph), undefined, cari ? armReach(pose[ph].a) : 1);
  const prop = propName ? <g transform={`translate(${g.hand[0]} ${g.hand[1]})`}>{PROPS[propName]}</g> : null;
  const gl = armGeom('L', pose.L, bodyDy, sh('L'), undefined, cari ? armReach(pose.L.a) : 1);
  const propL = p.propL ? <g transform={`translate(${gl.hand[0]} ${gl.hand[1]})`}>{PROPS[p.propL]}</g> : null;
  const arm = (side: 'L' | 'R') => <Arm side={side} p={pose[side]} lift={bodyDy} shoulder={sh(side)} />;
  const crossed = pose.crossed && view === 'front';
  const behind = (s: 'L' | 'R') => view === 'back' || (view === 'profile' ? s === 'L' : !crossed && pose[s].behind);
  const over = (s: 'L' | 'R') => view !== 'back' && !crossed && !behind(s) && !!pose[s].over;
  const mid = (s: 'L' | 'R') => view !== 'back' && !crossed && !behind(s) && !pose[s].over;
  const m = `translate(${x - FEET[0] * scale * (flip ? -1 : 1)} ${y - FEET[1] * scale}) scale(${flip ? -scale : scale} ${scale})`;
  const headT = `rotate(${p.tilt ?? 0} ${NECK[0]} ${NECK[1]}) translate(0 ${p.headDy ?? 0})${cari ? ' ' + about(cari.head[0], cari.head[1], NECK[0], NECK[1]) : ''}`;
  const hairT = cari ? about(cari.hair[0], cari.hair[1], 200, 150) : undefined;
  const headBase = plain ? <PlainHead def={def} /> : <Head shape={def.head} skin={def.skin} />;
  const face = {eyes: ex.eyes, brows: ex.brows, mouth: ex.mouth, blink: p.blink ?? 1, talk: p.talk ?? 0, lip: p.lip, turn: p.turn ?? 0, look: p.look ?? 0, flip};
  return (
    <g transform={m} shapeRendering="geometricPrecision" style={{['--lk' as any]: (p.lineK ?? lineFactor(scale * (p.zoom ?? camZoom))) * (ink ? INK_LOOK.line : isRetouch(look) || plain ? RETOUCH.line : 1)}}>
      <CharacterLook.Provider value={look}>
      {ink && <InkFilter seed={hashSeed(def.id) + (p.boil ?? 0) * 131} />}
      <g filter={ink ? `url(#${inkFilterId(hashSeed(def.id) + (p.boil ?? 0) * 131)})` : undefined}>
      {p.shadow !== false && <ellipse cx={200} cy={556} rx={70} ry={9} fill="#000" opacity={0.08} />}
      <Legs lift={bodyDy} feet={p.feet} angles={p.legs} showFeet={p.showFeet} narrow={view === 'profile' ? 1 : p.narrow} />
      <g transform={`translate(0 ${bodyDy}) rotate(${lean} 200 446)`}>
        {view === 'front' && hair.back && <g transform={headT}><g transform={hairT}>{hair.back}</g></g>}
        {behind('L') && arm('L')}{behind('R') && arm('R')}
        {behind('L') && propL}
        <g transform={view === 'profile' ? 'translate(200 0) scale(0.72 1) translate(-200 0)' : undefined}>
          <Outfit o={def.outfit} accent={def.accent} view={view} belly={def.build?.belly ?? 0} />
          {cari && view === 'front' && <BodyExtras c={cari} def={def} />}
          {view === 'front' && !pose.crossed && (p.badge ?? !!(cari && (def.real_person || def.badge))) && <NameBadge def={def} flip={flip} gleam={p.badgeGleam} />}
        </g>
        {mid('L') && arm('L')}{mid('R') && arm('R')}
        {crossed && <CrossedArms color={def.outfit.color} />}
        {!over(ph) && view !== 'back' && prop}
        {!behind('L') && !over('L') && propL}
        <g transform={headT}>
          {def.logo && <LogoHead id={def.logo} view={view} flip={flip} turn={face.turn} />}
          {view === 'front' && !def.logo && <>{cari ? <CariHead def={def} c={cari} base={headBase} /> : headBase}{hairT ? <g transform={hairT}>{hair.front}</g> : hair.front}<Face def={def} s={face} /></>}
          {view === 'profile' && plain && <PlainProfile def={def} ex={ex} blink={face.blink} talk={face.talk} lip={p.lip} look={face.look} flip={flip} />}
          {view === 'back' && plain && <PlainBack def={def} />}
          {view === 'profile' && !plain && !def.logo && <ProfileHead def={def} ex={ex} blink={face.blink} talk={face.talk} lip={p.lip} look={face.look} flip={flip} />}
          {view === 'back' && !plain && !def.logo && <BackHead def={def} />}
          <Symbols fx={p.fx} flip={flip} />
        </g>
        {over(ph) && prop}
        {over('L') && propL}
        {over('L') && arm('L')}{over('R') && arm('R')}
      </g>
      </g>
      </CharacterLook.Provider>
    </g>
  );
};

export const CharacterSvg: React.FC<CharacterProps & {width?: number; height?: number}> = ({width = 400, height = 600, ...p}) => (
  <svg viewBox="0 0 400 600" width={width} height={height}><Character {...p} /></svg>
);
