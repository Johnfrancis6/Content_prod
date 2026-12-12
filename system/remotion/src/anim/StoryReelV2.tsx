import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame, getStaticFiles} from 'remotion';
import {StyleCtx, Style} from '../lib/style';
import {lookStyle, LOOK_V2_DEFAULT, V1, V2} from '../lib/look';
import {handRect, rand, smoothClosed} from '../lib/geom';
import shotsData from '@video/shots.json';
import voiceData from '@video/voice.json';
import proofShots from './proof_u4_shots.json';
import {Voice, currentLine} from './actor';
import {Figure, HANDS_V3, LIGHT_DAY, LIGHT_LAMP} from './Figure';
import {CAST as CAST001} from '../cast/nvidia001';
import {CAST002} from '../cast/anthropic002';
import {solve, P2, clamp, ease, easeInOut, lerp} from './rig';
import {REEL, lookOptOf, dayOf, reconBoxOf, belowCard, makeReel, ReelV2Data, Cam, toScreen, blockOf, factOf, quoteOf, speechBox, FPS} from './reel2';
import {SetBack, SetFront, FurnitureBack, FurnitureFront, Floor, Prop, Furniture} from './Sets2';
import {Counter, DocPage, Ledger, Standard, MoneyFlow, TimelineStrip, StageCard} from './Inserts';
import {SET3, NO_FLOOR3, SetBack3, SetFront3, Furniture3, Prop3, ShareBar, Coin, TextCard} from './Sets3';
import {SET002, FLAT002, SetBack002, Furniture002, Flat002, FileCards} from './Sets002';
import {NO_FLOOR002, PlacePapers} from './Sets002b';
import {HookOpen, HOOK_OPEN_FRAMES} from '../videos/002/HookOpen';
import {SET4, NO_FLOOR4, SetBack4, SetFront4, Furniture4, Prop4, Curve, NetMap, WorldMap, ShareBars} from './Sets4';

const SET2_PROPS = ['sheet', 'cup', 'board', 'card', 'box', 'ledger-closed'];
const PROPS4 = ['laptop', 'folder', 'letter', 'coin'];
const AnyProp: React.FC<{kind: string; x: number; y: number; rot: number; f: number; state?: number}> = (p) =>
  SET2_PROPS.includes(p.kind) ? <Prop {...p} /> : PROPS4.includes(p.kind) ? <Prop4 {...p} /> : <Prop3 {...p} />;
const INSERT_SETS = ['standard', 'document', 'ledger', 'flow', 'insert', 'curve', 'netmap', 'worldmap', 'bars'];

// Story reel v2 (session 06e, D-62): the whole of 001-nvidia from shots.json with rig v2, the action library and
// the table read (scratch voices, never published). Logic shared with the checks lives in reel2.ts.

const R1 = makeReel(shotsData as unknown as ReelV2Data, voiceData as unknown as Voice & {frames: number});
// gate U4 proof (session 12): 001's shots with B04.01 re-cut in the v2 shot vocabulary (proof only; 001's shots.json is locked)
const PROOF = proofShots as unknown as ReelV2Data['shots'];
const RP = makeReel({...(shotsData as unknown as ReelV2Data), shots: [...(shotsData as unknown as ReelV2Data).shots.filter((x) => !PROOF.some((p) => p.scene === x.scene)), ...PROOF].sort((a, b) => a.start - b.start)}, voiceData as unknown as Voice & {frames: number});
const DATA = R1.DATA;
const VOICE = R1.VOICE;
const X0 = R1.X0;
const fr = R1.fr;
export const REEL2_FRAMES = VOICE.frames;
// real people (D-48): a name card from the block's captions
const CAST = [...CAST001, ...CAST002];
const REAL: Record<string, string> = Object.fromEntries(CAST.filter((c) => c.kind.startsWith('real')).map((c) => [c.id, c.name]));
// depth: the back moves less than the actors' plane, the front more
const layerT = (c: Cam, k: number) => {
  const z = 1 + (c.z - 1) * k;
  const cx = 960 + (c.cx - 960) * k;
  const cy = 540 + (c.cy - 540) * k;
  return `translate(960 540) scale(${z}) translate(${-cx} ${-cy})`;
};

// ---------- bubbles (D-54: white, slightly deformed, black text, words written with the voice) ----------
const blob = (x: number, y: number, w: number, h: number, seed: number) => {
  const pts: [number, number][] = [];
  const n = 30;
  for (let k = 0; k < n; k++) {
    const a = (k / n) * Math.PI * 2;
    const c = Math.cos(a);
    const s = Math.sin(a);
    const e = 0.34;
    pts.push([x + w / 2 + (w / 2) * Math.sign(c) * Math.pow(Math.abs(c), e) + (rand(seed + k) - 0.5) * 9, y + h / 2 + (h / 2) * Math.sign(s) * Math.pow(Math.abs(s), e) + (rand(seed + k + 50) - 0.5) * 7]);
  }
  return smoothClosed(pts);
};
const FIG = /^\$?[\d.,]+%?$|^million|^billion/;
const Words: React.FC<{words: {w: string; s: number}[]; t: number; keywords: string[]}> = ({words, t, keywords}) => (
  <>
    {words.map((w, i) => {
      const k = clamp((t - w.s + 0.03) / 0.08);
      const mark = FIG.test(w.w.replace(/[.,;:!?…'"]+$/, '')) || keywords.some((kw) => kw.split(' ').includes(w.w.replace(/[.,;:!?…]+$/, '')));
      return (
        <span key={i} style={{opacity: k, display: 'inline-block', transform: `translateY(${(1 - k) * 6}px)`, marginRight: '0.28em',
          background: mark ? 'linear-gradient(transparent 48%, #ffb627 48%, #ffb627 92%, transparent 92%)' : undefined}}>{w.w}</span>
      );
    })}
  </>
);

type BubbleSpec = {kind: 'speech' | 'memory' | 'narration'; x: number; y: number; w: number; h: number; tail?: P2; font: number; seed: number; pop: number};

export type ReelProps = {v2?: boolean; proof?: boolean; offset?: number};
export const StoryReelV2: React.FC<ReelProps> = ({v2 = false, proof = false, offset = 0}) => {
  const f = useCurrentFrame() + offset;
  const R = proof ? RP : R1;
  const LK = v2 ? V2 : V1;
  const t = X0 + f / FPS;
  const sh = R.shotAt(t);
  const sc = R.sceneOf(sh.scene);
  const block = blockOf(sc.block);
  // 002 (colour_script option 1, N0154): Print (C) for the life, Lamp (A) for the desk (S01, S12, S13; a scene may say look: 'A')
  const is002 = REEL.video === '002-anthropic';
  const lookOpt = lookOptOf(sc, block.section);
  const day = dayOf(sc, block); // 002: Print reads as daylight paper
  const style: Style = lookStyle(lookOpt, {...block.palette, day}, REEL.moneyColour, v2 || is002);
  const lamp0 = R.lampAt(sc, t);
  const lamp = lamp0 > 0 ? LK.lampMin + (1 - LK.lampMin) * lamp0 : 0;
  const cam = R.camAt(sh, t);
  const voice = VOICE;
  const line = currentLine(voice, f);

  // pass 1: where every head is (for the eyes); pass 2: full poses with the face layers
  const posed = R.poseScene(sc, f);
  const byId: Record<string, (typeof posed)[number]> = {};
  posed.forEach((p) => (byId[p.a.spec.id] = p));

  // props: at rest, or in a hand (key `by: "CH01:R"`)
  // 06e: a key may carry `state` (a laptop's lid) and `glide` (seconds to slide there from the previous resting place)
  const props = sc.props.map((pr) => {
    const keys = pr.keys.filter((k) => fr(k.t) <= f);
    const k = (keys[keys.length - 1] ?? pr.keys[0]) as any;
    const state = [...keys].reverse().find((q: any) => q.state !== undefined)?.state ?? 0;
    if (k.by) {
      const [id, side] = k.by.split(':');
      const p = byId[id];
      if (p) {
        const h = side === 'L' ? p.joints.haL : p.joints.haR;
        return {pr, x: h[0], y: h[1] + 10 * p.a.build.scale, rot: p.pose.lean * 0.5, state};
      }
    }
    const prev = keys.length > 1 ? (keys[keys.length - 2] as any) : null;
    if (k.glide && prev && prev.x !== undefined) {
      const g = easeInOut((t - k.t) / k.glide);
      return {pr, x: lerp(prev.x, k.x ?? 0, g), y: lerp(prev.y, k.y ?? 0, g), rot: 0, state};
    }
    return {pr, x: k.x ?? 0, y: k.y ?? 0, rot: 0, state};
  });

  const furniture: Furniture[] = [...(sc.furniture ?? []), ...(sc.set === 'workshop' ? [{kind: 'bench'}] : [])];
  const inBack = posed.filter((p) => (p.a.spec as any).behind === 'counter' && p.a.spec.id !== sh.fg?.actor);
  const inFront = posed.filter((p) => (p.a.spec as any).behind !== 'counter' && !p.a.spec.back && p.a.spec.id !== sh.fg?.actor);
  const audience = posed.filter((p) => p.a.spec.back);
  // U5 (v2 only): rig v3 set light on characters (Lamp sections: lamp side; daylight: soft day light) and hands ×1.3; 001 (v1) unchanged
  const figLight = v2 ? (day ? LIGHT_DAY : lamp > 0 ? LIGHT_LAMP : undefined) : undefined;
  const figLook = (l: (typeof posed)[number]['a']['look']) => (v2 ? {...l, hands: HANDS_V3} : l);
  const fig = (p: (typeof posed)[number]) => <Figure key={p.a.spec.id} id={`${sc.id}-${p.a.spec.id}`} pose={p.pose} j={p.joints} b={p.a.build} look={figLook(p.a.look)} hairLag={p.hairLag} back={p.a.spec.back} light={figLight} />;
  const night = !day;
  const dawn = sc.dawn !== undefined ? 1 - ease((t - sc.dawn) / 2.5) : 0; // D-62: first daylight over 2.5 s

  // over-the-shoulder: the foreground actor seen from behind, in screen space
  let fgEl: React.ReactNode = null;
  if (sh.fg) {
    const p = byId[sh.fg.actor];
    if (p) {
      const b = {...p.a.build, scale: sh.fg.scale, ground: sh.fg.ground};
      const pose = {...p.pose, x: sh.fg.x, tw: -p.pose.tw * 0.4, open: 0};
      fgEl = <Figure id={`fg-${sh.id}`} pose={pose} j={solve(pose, b)} b={b} look={p.a.look} back />;
    }
  }

  // inserts
  const item = (kind: string) => sc.items.find((i) => i.kind === kind);
  const doc = item('doc');
  const ledger = item('ledger');
  const flow = item('flow');
  const timeline = item('timeline');
  const counter = item('counter');

  // ---------- text layers ----------
  const bubbles: (BubbleSpec & {words: {w: string; s: number}[]; keywords: string[]})[] = [];
  if (line && t - X0 < line.end + 0.35) {
    const lt = t - X0;
    const pop = easeInOut((lt - line.start) / 0.18);
    const keywords = block.lines.find((l) => l.id === line.id)?.keywords ?? [];
    const words = line.words.map((w) => ({w: w.w, s: w.s}));
    const chars = line.words.map((w) => w.w).join(' ').length;
    const speaker = posed.find((p) => p.a.spec.cast === line.speaker && !p.a.spec.back);
    const vo = speaker && (speaker.a.spec.voiceover ?? []).includes(line.id);
    const spec = block.lines.find((l) => l.id === line.id) as {key?: boolean} | undefined;
    // D-84 Q10 (v2): the narration bubble only in hook blocks and on lines marked `key`; YouTube captions carry the rest
    const narrationShown = !v2 || !!block.hook || !!spec?.key;
    if (line.speaker === 'NARRATOR' || !speaker) {
      if (narrationShown) {
      const w = Math.min(1500, chars * 17 + 120);
      bubbles.push({kind: 'narration', x: 960 - w / 2, y: 1080 - 30 - (chars > 90 ? 128 : 88), w, h: chars > 90 ? 110 : 72, font: 32, seed: line.id.length * 7, pop, words, keywords});
      }
    } else {
      const sb = speechBox(posed, cam, line, sh.fg?.actor)!;
      const {head, r, box, font} = sb;
      if (vo) bubbles.push({kind: 'memory', ...box, tail: [clamp(head[0] + 10, 80, 1840), clamp(head[1] - r * 1.15, 40, 1040)], font, seed: 17, pop, words, keywords});
      else bubbles.push({kind: 'speech', ...box, tail: [head[0] + (head[0] < 960 ? 1 : -1) * r * 0.25, head[1] - r * 1.12], font, seed: line.id.charCodeAt(line.id.length - 1) + line.id.length, pop, words, keywords});
    }
  }
  // v2: a bubble never runs under the reconstruction card (top-left band); it moves down below the card
  const reconBox = sc.recon && block.reconCard ? reconBoxOf(block.reconCard) : null;
  if (v2) bubbles.forEach((b, i) => (bubbles[i] = belowCard(b, reconBox)));
  // a scene may add name cards the block's captions lack (real people drawn there, D-48; 002 N0168)
  const captions = [...(block.captions ?? []), ...((sc as any).captions ?? [])];
  const nameCards = posed.filter((p) => REAL[p.a.spec.cast] && !p.a.spec.back).map((p) => {
    const first = REAL[p.a.spec.cast].split(' ')[0];
    const label = captions.find((c) => c.startsWith(first)) ?? (p.a.spec.cast === 'CH05' ? 'Jensen Huang' : null);
    if (!label) return null;
    const head = toScreen(cam, p.joints.head);
    const feet = toScreen(cam, [p.pose.x, p.a.build.ground]);
    if (head[0] < 60 || head[0] > 1860) return null;
    return {label, x: clamp(head[0], 200, 1720), y: clamp(feet[1] + 16, 120, 905)};
  }).filter(Boolean).map((c: any, i: number) => {
    // 06e: a name card never touches a bubble or the narration; else it goes to the top band, under the recon card
    const box = {x: c.x - 190, y: c.y, w: 380, h: 50};
    const hit = bubbles.some((b) => box.x < b.x + b.w && b.x < box.x + box.w && box.y < b.y + b.h + 10 && b.y < box.y + box.h + 10);
    return hit ? {...c, x: 230 + i * 400, y: 112} : c;
  }) as {label: string; x: number; y: number}[];
  const recon = sc.recon ? block.reconCard : null;
  const stageCaption = sc.set === 'stage' ? captions[0] : null;

  return (
    <StyleCtx.Provider value={style}>
      {/* s9 (002 v4): key={f} remounts the frame tree every frame: a reused DOM left stale pixels of earlier frames in renders (a 2nd Boris and name card at 6:13 in v3), never in stills */}
      <AbsoluteFill key={f} style={{background: style.wall, overflow: 'hidden'}}>
        {/* 002 hook: the IPO-day animation (HookOpen002) under the reel's text layers */}
        {sc.set === 'hookopen' && <HookOpen audio={false} frame={Math.min(f - Math.round(sc.start * FPS), HOOK_OPEN_FRAMES + 30)} />}
        <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
          {/* D-84 Q9 (v2): deformation pass on the coded sets (D-53 hand-made look); one fixed noise per scene, no boil */}
          {v2 && (
            <defs>
              <filter id="deform" x="-3%" y="-3%" width="106%" height="106%">
                <feTurbulence type="fractalNoise" baseFrequency="0.008 0.011" numOctaves={2} seed={[...sc.id].reduce((a, c) => a + c.charCodeAt(0), 0) % 97} />
                <feDisplacementMap in="SourceGraphic" scale={LK.deform} xChannelSelector="R" yChannelSelector="G" />
              </filter>
            </defs>
          )}
          {INSERT_SETS.includes(sc.set) || FLAT002.includes(sc.set) ? (
            <g transform={layerT(cam, 1)}>
              {FLAT002.includes(sc.set) && <Flat002 kind={sc.set} t={t} f={f} sc={sc} />}
              {sc.set === 'curve' && item('curve') && <Curve t={t} {...item('curve')} points={item('curve').points.map((p: any) => ({...p, fact: factOf(p.fact)}))} tag={item('curve').tag && {...item('curve').tag, fact: factOf(item('curve').tag.fact)}} back={item('curve').back && {...item('curve').back, fact: factOf(item('curve').back.fact)}} />}
              {sc.set === 'netmap' && item('netmap') && <NetMap t={t} nodes={item('netmap').nodes.map((n: any) => ({...n, fact: n.fact && factOf(n.fact)}))} />}
              {sc.set === 'worldmap' && <WorldMap t={t} t0={item('worldmap')?.t0 ?? sc.start} />}
              {sc.set === 'bars' && item('bars') && <ShareBars t={t} bars={item('bars').bars.map((b: any) => ({...b, pct: factOf(b.fact).value ?? 0}))} source={[...new Set(item('bars').bars.map((b: any) => `${quoteOf(b.fact).publisher}, ${quoteOf(b.fact).title}`))].join(' · ')} />}
              {sc.set === 'standard' && <Standard t={t} f={f} mode={sc.mode as any} tJoin={sc.t_join} />}
              {sc.set === 'document' && doc && <DocPage t={t} fact={factOf(doc.fact)} doc={quoteOf(doc.fact)} lines={doc.lines} highlights={doc.highlights} />}
              {sc.set === 'ledger' && ledger && <Ledger t={t} rows={ledger.rows} stamps={ledger.stamps} dim={sc.dim} />}
              {sc.set === 'flow' && flow && <MoneyFlow t={t} f={f} from={flow.from} to={flow.to} fact={factOf(flow.fact)} t0={flow.t0} t1={flow.t1} label={flow.label} />}
            </g>
          ) : (
            <>
              <g transform={layerT(cam, 0.9)} filter={v2 ? 'url(#deform)' : undefined}>
                {SET002.includes(sc.set) ? <SetBack002 kind={sc.set} f={f} lamp={lamp} day={day} t={t} sc={sc} /> : SET4.includes(sc.set) ? <SetBack4 kind={sc.set} f={f} lamp={lamp} day={day} t={t} sc={sc} /> : SET3.includes(sc.set) ? <SetBack3 kind={sc.set} f={f} lamp={lamp} day={day} /> : <SetBack kind={sc.set} f={f} lamp={lamp} day={day} furniture={furniture} />}
              </g>
              <g transform={layerT(cam, 1)}>
                <g filter={v2 ? 'url(#deform)' : undefined}>
                {!['stage', 'keynote', ...NO_FLOOR3, ...NO_FLOOR4, ...NO_FLOOR002].includes(sc.set) && <Floor />}
                <FurnitureBack items={furniture} />
                <Furniture3 kind={sc.set} />
                <Furniture4 kind={sc.set} />
                <Furniture002 kind={sc.set} sc={sc} t={t} f={f} />
                </g>
                {SET002.includes(sc.set) && <PlacePapers t={t} f={f} sc={sc} />}
                {sc.set === 'stage' && <StageCard t={t} f={f} tSpot={item('spot')?.t ?? 0} tDraw={item('screen-draw')?.t ?? 1e9} />}
                {inBack.map(fig)}
                <g filter={v2 ? 'url(#deform)' : undefined}>
                <FurnitureFront items={furniture} />
                <Furniture3 kind={sc.set} front />
                <Furniture4 kind={sc.set} front />
                </g>
                {props.filter((p) => !p.pr.keys.some((k) => k.by)).map((p) => <AnyProp key={p.pr.id} kind={p.pr.kind} x={p.x} y={p.y} rot={p.rot} f={f} state={p.state} />)}
                {inFront.map(fig)}
                {props.filter((p) => p.pr.keys.some((k) => k.by)).map((p) => <AnyProp key={p.pr.id} kind={p.pr.kind} x={p.x} y={p.y} rot={p.rot} f={f} state={p.state} />)}
                {audience.map(fig)}
              </g>
              <g transform={layerT(cam, 1.12)} filter={v2 ? 'url(#deform)' : undefined}>
                <SetFront kind={sc.set} f={f} benchFront={sc.bench_front} />
                <SetFront3 kind={sc.set} f={f} />
                <SetFront4 kind={sc.set} f={f} />
              </g>
            </>
          )}
          {fgEl}
          {/* light: night vignette, the lamp's breath, the first daylight */}
          <defs>
            <radialGradient id="vig" cx="50%" cy="45%" r="75%">
              <stop offset="0.55" stopColor="#000" stopOpacity={0} />
              <stop offset="1" stopColor="#000" stopOpacity={night ? LK.vignette : 0.18} />
            </radialGradient>
          </defs>
          <rect x={0} y={0} width={1920} height={1080} fill="url(#vig)" />
          {night && !INSERT_SETS.includes(sc.set) && !FLAT002.includes(sc.set) && <rect x={0} y={0} width={1920} height={1080} fill="#05080a" opacity={clamp(LK.darkMax - lamp * LK.darkMax, 0, 0.5)} />}
          {dawn > 0 && <rect x={0} y={0} width={1920} height={1080} fill="#0b0f12" opacity={0.7 * dawn} />}
          {counter && !(counter.t2 && t > counter.t2) && <Counter fact={factOf(counter.fact)} t={t} t0={counter.t0} t1={counter.t1} x={counter.pos[0]} y={counter.pos[1]} label={counter.label} />}
          {item('sharebar') && <ShareBar t={t} {...item('sharebar')} pct={factOf(item('sharebar').fact).value ?? 0} />}
          {item('coin') && <Coin t={t} {...item('coin')} />}
          {item('card') && <TextCard t={t} {...item('card')} />}
          {item('filecards') && <FileCards t={t} cards={item('filecards').cards} />}
          {timeline && <TimelineStrip t={t} events={timeline.events.map((e: any) => ({...e, fact: factOf(e.fact)}))} />}
          {/* bubble shapes */}
          {bubbles.map((b, i) => {
            const sx = 0.86 + 0.14 * b.pop;
            const cx = b.x + b.w / 2;
            const cy = b.y + b.h / 2;
            return (
              <g key={i} opacity={b.pop} transform={`translate(${cx} ${cy}) scale(${sx}) translate(${-cx} ${-cy})`}>
                {b.kind === 'speech' && b.tail && (() => {
                  // 06e: a tail never runs across the frame (and over another face): at most 110 px towards the speaker
                  const [hx, hy] = b.tail!;
                  const ex = clamp(hx, b.x + 60, b.x + b.w - 60);
                  const ey = hy > b.y + b.h ? b.y + b.h : hy < b.y ? b.y : hy;
                  const dl = Math.hypot(hx - ex, hy - ey);
                  const kk = dl > 110 ? 110 / dl : 1;
                  const [tx, ty] = [ex + (hx - ex) * kk, ey + (hy - ey) * kk];
                  const bx = clamp(tx, b.x + 60, b.x + b.w - 60);
                  const by = ty > b.y + b.h ? b.y + b.h - 10 : ty < b.y ? b.y + 10 : b.y + b.h / 2;
                  const sideTail = ty >= b.y && ty <= b.y + b.h;
                  const ax = sideTail ? (tx > cx ? b.x + b.w - 10 : b.x + 10) : bx;
                  const d = sideTail ? `M ${ax} ${by - 26} L ${tx} ${ty} L ${ax} ${by + 26} Z` : `M ${ax - 30} ${by} Q ${(ax + tx) / 2} ${(by + ty) / 2} ${tx} ${ty} Q ${(ax + tx) / 2 + 20} ${(by + ty) / 2} ${ax + 30} ${by} Z`;
                  return <path d={d} fill="#fff" stroke="#000" strokeWidth={6} strokeLinejoin="round" />;
                })()}
                {b.kind === 'memory' && b.tail && [0.35, 0.6, 0.82].map((k, j) => {
                  const px = lerp(cx, b.tail![0], k);
                  const py = lerp(b.tail![1] < b.y ? b.y : b.y + b.h, b.tail![1], k);
                  return <ellipse key={j} cx={px} cy={py} rx={18 - j * 5} ry={14 - j * 4} fill="#fff" stroke="#000" strokeWidth={5} />;
                })}
                <path d={blob(b.x, b.y, b.w, b.h, b.seed)} fill="#fff" stroke="#000" strokeWidth={b.kind === 'narration' ? 5 : 6} />
              </g>
            );
          })}
          {recon && <path d={handRect(36, 30, Math.min(90 + recon.length * 15.5, 1150), 64, 2, 7)} fill="#f6f0e2" stroke="#2b1a12" strokeWidth={4} />}
        </svg>
        {bubbles.map((b, i) => (
          <div key={i} style={{position: 'absolute', left: b.x + 34, top: b.y + 14, width: b.w - 68, height: b.h - 28, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center',
            fontFamily: 'Shantell Sans', fontWeight: b.kind === 'narration' ? 500 : 800, fontSize: b.font, lineHeight: 1.22, color: '#000', fontStyle: b.kind === 'memory' ? 'italic' : 'normal', opacity: b.pop}}>
            <div><Words words={b.words} t={t - X0} keywords={b.keywords} /></div>
          </div>
        ))}
        {recon && <div style={{position: 'absolute', left: 62, top: 41, fontFamily: 'Caveat Brush', fontSize: 32, color: '#2b1a12', whiteSpace: 'nowrap'}}>{recon}</div>}
        {nameCards.map((c, i) => (
          <div key={i} style={{position: 'absolute', left: c.x - 190, top: c.y, width: 380, textAlign: 'center', fontFamily: 'Caveat Brush', fontSize: 32, color: '#2b1a12', background: '#f6f0e2',
            border: '3px solid #2b1a12', borderRadius: 6, padding: '2px 6px', transform: `rotate(${i % 2 ? 1.5 : -1.5}deg)`}}>{c.label}</div>
        ))}
        {stageCaption && t > (item('spot')?.t ?? 0) + 0.8 && (
          <div style={{position: 'absolute', left: 760, top: 830, width: 400, textAlign: 'center', fontFamily: 'Caveat Brush', fontSize: 38, color: '#2b1a12', background: '#f6f0e2', border: '3px solid #2b1a12', borderRadius: 6, transform: 'rotate(-1.5deg)'}}>{stageCaption}</div>
        )}
      </AbsoluteFill>
    </StyleCtx.Provider>
  );
};

export const StoryReelV2AV: React.FC<ReelProps> = (props) => {
  // 002 on: the final voice (stage 07, Drive audio/voice.wav, git-ignored copy); 001: its table read
  const wav = REEL.video === '002-anthropic' ? 'reel/voice_002.wav' : 'reel/table_read.wav';
  const audio = !props.proof && getStaticFiles().some((x) => x.name === wav);
  return (
    <AbsoluteFill>
      <StoryReelV2 {...props} />
      {audio && <Audio src={staticFile(wav)} />}
    </AbsoluteFill>
  );
};
