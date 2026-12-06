import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame, getStaticFiles} from 'remotion';
import {StyleCtx, Style} from '../lib/style';
import {lookStyle} from '../lib/look';
import {handRect, rand, smoothClosed} from '../lib/geom';
import {REEL} from '../reel/StoryReel';
import {FactView} from '../reel/BlockFrame';
import shotsData from '../../../../videos/001-nvidia/05_production/shots.json';
import voiceData from './voice_001-nvidia.json';
import {makeActor, poseOf, Actor, Voice, currentLine, ActorSpec} from './actor';
import {Figure} from './Figure';
import {solve, evaluate, standPose, P2, clamp, ease, easeInOut, lerp} from './rig';
import {SetBack, SetFront, FurnitureBack, FurnitureFront, Floor, Prop, Furniture} from './Sets2';
import {Counter, DocPage, Ledger, Standard, MoneyFlow, TimelineStrip, StageCard} from './Inserts';
import {Action} from './actions';

// Animation test (session 06d, D-60): S04–S06 of 001-nvidia (2:17.3 → 5:08.3) rendered from shots.json with
// rig v2, the action library and the table read (scratch voices, never published).

type Shot = {id: string; block: string; scene: string; start: number; end: number; size: string; camera: {from: number[]; to: number[]; move: string}; fg?: {actor: string; x: number; ground: number; scale: number}};
type Scene = {id: string; block: string; start: number; end: number; set: string; cast: (ActorSpec & {actions: (Action & {t: number})[]; extraLook?: number})[]; props: {id: string; kind: string; keys: {t: number; x?: number; y?: number; by?: string}[]}[]; items: any[];
  furniture?: Furniture[]; recon?: boolean; lamp?: string; day?: boolean; dawn?: number; bench_front?: boolean; mode?: string; t_join?: number; dim?: number; bell?: number};

const DATA = shotsData as unknown as {fps: number; excerpt: [number, number]; scenes: Scene[]; shots: Shot[]};
const VOICE = voiceData as unknown as Voice & {frames: number};
const FPS = 30;
const X0 = DATA.excerpt[0];
export const ANIM_FRAMES = VOICE.frames;
const fr = (t: number) => Math.round((t - X0) * FPS);

const TONES: Record<string, string> = {};
REEL.blocks.forEach((b) => b.lines.forEach((l) => (TONES[l.id] = l.tone)));
const blockOf = (id: string) => REEL.blocks.find((b) => b.id === id)!;
const factOf = (id: string): FactView => {
  for (const b of REEL.blocks) for (const s of b.show) for (const f of s.facts) if (f.id === id) return f;
  throw new Error(`fact ${id} not in the reel data`);
};

// actors are built once per scene (clips are pure functions of the frame)
const EXTRA_LABELS = ['CH13 staff', 'CH13 staff', 'CH13 staff'];
const STAFF_TINT = [{wardrobe: '#5a6a72', hair: '#6a5038', hairStyle: 'bun'}, {wardrobe: '#6b5a4a', hair: '#2a2420', hairStyle: 'short'}, {wardrobe: '#4f6475', hair: '#8a6a44', hairStyle: 'side'}];
const ACTORS: Record<string, Actor[]> = {};
DATA.scenes.forEach((sc) => {
  ACTORS[sc.id] = sc.cast.map((c) => {
    const a = makeActor({...c, look: c.extraLook !== undefined ? EXTRA_LABELS[c.extraLook] : c.look, actions: c.actions.map((x) => ({...x, f: fr(x.t)}))});
    if (c.extraLook !== undefined) a.look = {...a.look, ...(STAFF_TINT[c.extraLook] as any), wardrobeShade: a.look.wardrobeShade, head: [{w: 0.95, h: 1.05, square: 2.2}, {w: 1.08, h: 0.95, square: 2.6}, {w: 0.92, h: 1.0, square: 2}][c.extraLook]};
    if (c.cast === 'CH14') a.look = {...a.look, faceless: true};
    return a;
  });
});

const camAt = (sh: Shot, t: number) => {
  const k = easeInOut((t - sh.start) / Math.max(sh.end - sh.start, 0.1));
  const [x0, y0, z0] = sh.camera.from;
  const [x1, y1, z1] = sh.camera.to;
  return {cx: lerp(x0, x1, k), cy: lerp(y0, y1, k), z: lerp(z0, z1, k)};
};
// depth: the back moves less than the actors' plane, the front more
const layerT = (c: {cx: number; cy: number; z: number}, k: number) => {
  const z = 1 + (c.z - 1) * k;
  const cx = 960 + (c.cx - 960) * k;
  const cy = 540 + (c.cy - 540) * k;
  return `translate(960 540) scale(${z}) translate(${-cx} ${-cy})`;
};
const toScreen = (c: {cx: number; cy: number; z: number}, p: P2): P2 => [(p[0] - c.cx) * c.z + 960, (p[1] - c.cy) * c.z + 540];

const lampLevel = (mode: string | undefined, f: number, day: boolean) => {
  if (day || mode === 'off') return 0;
  const n = (k: number) => rand(Math.floor(f / k));
  switch (mode) {
    case 'flicker':
      return 0.85 - (n(3) > 0.93 ? 0.45 : 0) - 0.08 * Math.sin(f / 7);
    case 'flicker-hard':
      return n(2) > 0.8 ? 0.15 : n(5) > 0.7 ? 0.5 : 0.75;
    case 'low':
      return 0.62 + 0.04 * Math.sin(f / 9);
    case 'dim':
      return 0.45;
  }
  return 0.8;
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

const placeBubble = (head: P2, r: number, chars: number, font: number): {x: number; y: number; w: number; h: number} => {
  const w = Math.min(760, Math.max(300, chars * font * 0.5 + 90));
  const lines = Math.ceil((chars * font * 0.52) / (w - 80));
  const h = lines * font * 1.3 + 70;
  let x = head[0] - w / 2;
  let y = head[1] - r - 60 - h;
  if (y < 24) {
    const right = head[0] < 960;
    x = right ? head[0] + r + 70 : head[0] - r - 70 - w;
    y = head[1] - r - h * 0.3;
  }
  x = clamp(x, 30, 1890 - w);
  y = clamp(y, 24, 900 - h);
  return {x, y, w, h};
};

export const AnimTest: React.FC = () => {
  const f = useCurrentFrame();
  const t = X0 + f / FPS;
  const sh = DATA.shots.find((s) => t >= s.start && t < s.end) ?? DATA.shots[DATA.shots.length - 1];
  const sc = DATA.scenes.find((s) => s.id === sh.scene)!;
  const block = blockOf(sc.block);
  const day = !!block.palette.day;
  const style: Style = lookStyle('AB', block.palette, REEL.moneyColour);
  const lamp = lampLevel(sc.lamp, f, day);
  const cam = camAt(sh, t);
  const actors = ACTORS[sc.id];
  const voice = VOICE;
  const line = currentLine(voice, f);

  // pass 1: where every head is (for the eyes); pass 2: full poses with the face layers
  const positions: Record<string, P2> = {};
  actors.forEach((a) => (positions[a.spec.id] = solve(evaluate(standPose(a.spec.x, a.spec.tw), a.clips, f, a.build), a.build).head));
  const posed = actors.map((a) => ({a, ...poseOf(a, f, {voice, positions, tones: TONES})}));
  const byId: Record<string, (typeof posed)[number]> = {};
  posed.forEach((p) => (byId[p.a.spec.id] = p));

  // props: at rest, or in a hand (key `by: "CH01:R"`)
  const props = sc.props.map((pr) => {
    const keys = pr.keys.filter((k) => fr(k.t) <= f);
    const k = keys[keys.length - 1] ?? pr.keys[0];
    if (k.by) {
      const [id, side] = k.by.split(':');
      const p = byId[id];
      if (p) {
        const h = side === 'L' ? p.joints.haL : p.joints.haR;
        return {pr, x: h[0], y: h[1] + 10 * p.a.build.scale, rot: p.pose.lean * 0.5};
      }
    }
    return {pr, x: k.x ?? 0, y: k.y ?? 0, rot: 0};
  });

  const furniture: Furniture[] = [...(sc.furniture ?? []), ...(sc.set === 'workshop' ? [{kind: 'bench'}] : [])];
  const inBack = posed.filter((p) => (p.a.spec as any).behind === 'counter' && p.a.spec.id !== sh.fg?.actor);
  const inFront = posed.filter((p) => (p.a.spec as any).behind !== 'counter' && !p.a.spec.back && p.a.spec.id !== sh.fg?.actor);
  const audience = posed.filter((p) => p.a.spec.back);
  const fig = (p: (typeof posed)[number]) => <Figure key={p.a.spec.id} id={`${sc.id}-${p.a.spec.id}`} pose={p.pose} j={p.joints} b={p.a.build} look={p.a.look} hairLag={p.hairLag} back={p.a.spec.back} />;
  const night = !day;
  const dawn = sc.dawn !== undefined ? 1 - ease((t - sc.dawn) / 1.0) : 0;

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
    if (line.speaker === 'NARRATOR' || !speaker) {
      const w = Math.min(1500, chars * 17 + 120);
      bubbles.push({kind: 'narration', x: 960 - w / 2, y: 1080 - 30 - (chars > 90 ? 128 : 88), w, h: chars > 90 ? 110 : 72, font: 32, seed: line.id.length * 7, pop, words, keywords});
    } else {
      const head = toScreen(cam, speaker.joints.head);
      const r = 140 * speaker.a.build.scale * cam.z;
      const font = 38;
      const box = placeBubble(head, r, chars, font);
      if (vo) bubbles.push({kind: 'memory', ...box, y: 110, x: 960 - box.w / 2, tail: [clamp(head[0] + 10, 80, 1840), clamp(head[1] - r - 20, 120 + box.h, 1000)], font, seed: 17, pop, words, keywords});
      else bubbles.push({kind: 'speech', ...box, tail: [head[0] + (head[0] < 960 ? 1 : -1) * r * 0.25, head[1] - r * 1.12], font, seed: line.id.charCodeAt(line.id.length - 1) + line.id.length, pop, words, keywords});
    }
  }
  const captions = block.captions ?? [];
  const nameCards = posed.filter((p) => ['CH05', 'CH08'].includes(p.a.spec.cast)).map((p) => {
    const label = captions.find((c) => c.startsWith(p.a.spec.cast === 'CH05' ? 'Jensen' : 'Shoichiro')) ?? (p.a.spec.cast === 'CH05' ? 'Jensen Huang' : null);
    if (!label) return null;
    const head = toScreen(cam, p.joints.head);
    const feet = toScreen(cam, [p.pose.x, p.a.build.ground]);
    if (head[0] < 60 || head[0] > 1860) return null;
    return {label, x: clamp(head[0], 200, 1720), y: clamp(feet[1] + 16, 120, 905)};
  }).filter(Boolean) as {label: string; x: number; y: number}[];
  const recon = sc.recon ? block.reconCard : null;
  const stageCaption = sc.set === 'stage' ? captions[0] : null;

  return (
    <StyleCtx.Provider value={style}>
      <AbsoluteFill style={{background: style.wall, overflow: 'hidden'}}>
        <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
          {['standard', 'document', 'ledger', 'flow'].includes(sc.set) ? (
            <g transform={layerT(cam, 1)}>
              {sc.set === 'standard' && <Standard t={t} f={f} mode={sc.mode as any} tJoin={sc.t_join} />}
              {sc.set === 'document' && doc && <DocPage t={t} fact={factOf(doc.fact)} lines={doc.lines} highlights={doc.highlights} />}
              {sc.set === 'ledger' && ledger && <Ledger t={t} rows={ledger.rows} stamps={ledger.stamps} dim={sc.dim} />}
              {sc.set === 'flow' && flow && <MoneyFlow t={t} f={f} from={flow.from} to={flow.to} fact={factOf(flow.fact)} t0={flow.t0} t1={flow.t1} label={flow.label} />}
            </g>
          ) : (
            <>
              <g transform={layerT(cam, 0.9)}>
                <SetBack kind={sc.set} f={f} lamp={lamp} day={day} furniture={furniture} />
              </g>
              <g transform={layerT(cam, 1)}>
                {sc.set !== 'stage' && <Floor />}
                <FurnitureBack items={furniture} />
                {sc.set === 'stage' && <StageCard t={t} f={f} tSpot={item('spot')?.t ?? 0} tDraw={item('screen-draw')?.t ?? 1e9} />}
                {inBack.map(fig)}
                <FurnitureFront items={furniture} />
                {props.filter((p) => !p.pr.keys.some((k) => k.by)).map((p) => <Prop key={p.pr.id} kind={p.pr.kind} x={p.x} y={p.y} rot={p.rot} f={f} />)}
                {inFront.map(fig)}
                {props.filter((p) => p.pr.keys.some((k) => k.by)).map((p) => <Prop key={p.pr.id} kind={p.pr.kind} x={p.x} y={p.y} rot={p.rot} f={f} />)}
                {audience.map(fig)}
              </g>
              <g transform={layerT(cam, 1.12)}>
                <SetFront kind={sc.set} f={f} benchFront={sc.bench_front} />
              </g>
            </>
          )}
          {fgEl}
          {/* light: night vignette, the lamp's breath, the first daylight */}
          <defs>
            <radialGradient id="vig" cx="50%" cy="45%" r="75%">
              <stop offset="0.55" stopColor="#000" stopOpacity={0} />
              <stop offset="1" stopColor="#000" stopOpacity={night ? 0.55 : 0.18} />
            </radialGradient>
          </defs>
          <rect x={0} y={0} width={1920} height={1080} fill="url(#vig)" />
          {night && !['document', 'ledger', 'standard'].includes(sc.set) && <rect x={0} y={0} width={1920} height={1080} fill="#05080a" opacity={clamp(0.32 - lamp * 0.32, 0, 0.5)} />}
          {dawn > 0 && <rect x={0} y={0} width={1920} height={1080} fill="#0b0f12" opacity={0.7 * dawn} />}
          {counter && <Counter fact={factOf(counter.fact)} t={t} t0={counter.t0} t1={counter.t1} x={counter.pos[0]} y={counter.pos[1]} label={counter.label} />}
          {timeline && <TimelineStrip t={t} events={timeline.events.map((e: any) => ({...e, fact: factOf(e.fact)}))} />}
          {/* bubble shapes */}
          {bubbles.map((b, i) => {
            const sx = 0.86 + 0.14 * b.pop;
            const cx = b.x + b.w / 2;
            const cy = b.y + b.h / 2;
            return (
              <g key={i} opacity={b.pop} transform={`translate(${cx} ${cy}) scale(${sx}) translate(${-cx} ${-cy})`}>
                {b.kind === 'speech' && b.tail && (() => {
                  const [tx, ty] = b.tail!;
                  const bx = clamp(tx, b.x + 60, b.x + b.w - 60);
                  const by = ty > b.y + b.h ? b.y + b.h - 10 : ty < b.y ? b.y + 10 : b.y + b.h / 2;
                  const sideTail = ty >= b.y && ty <= b.y + b.h;
                  const ax = sideTail ? (tx > cx ? b.x + b.w - 10 : b.x + 10) : bx;
                  const d = sideTail ? `M ${ax} ${by - 26} L ${tx} ${ty} L ${ax} ${by + 26} Z` : `M ${ax - 30} ${by} Q ${(ax + tx) / 2} ${(by + ty) / 2} ${tx} ${ty} Q ${(ax + tx) / 2 + 20} ${(by + ty) / 2} ${ax + 30} ${by} Z`;
                  return <path d={d} fill="#fff" stroke="#000" strokeWidth={6} strokeLinejoin="round" />;
                })()}
                {b.kind === 'memory' && b.tail && [0.35, 0.6, 0.82].map((k, j) => {
                  const px = lerp(cx, b.tail![0], k);
                  const py = lerp(b.y + b.h, b.tail![1], k);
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

export const AnimTestAV: React.FC = () => {
  const audio = getStaticFiles().some((x) => x.name === 'anim/excerpt.wav');
  return (
    <AbsoluteFill>
      <AnimTest />
      {audio && <Audio src={staticFile('anim/excerpt.wav')} />}
    </AbsoluteFill>
  );
};
