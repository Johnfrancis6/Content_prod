import React from 'react';
import {StyleCtx, Style} from '../lib/style';
import {lookStyle, LookOption, SectionPalette, mix} from '../lib/look';
import {handRect, rand, smoothClosed} from '../lib/geom';
import {Character, Mouth, Pose, Brows} from '../components/Character';
import {GrowthChart} from '../components/GrowthChart';
import {DocHighlight} from '../components/StoryGraphics';
import {Veil} from '../components/Workshop';
import {CAST, EXTRAS, Look} from '../cast/nvidia001';
import {SetLayer, SetKind, FLOOR_Y} from './Sets';

// One story-reel frame for one block (stage 06): set, cast, the line being said, cards, figures.
// Everything comes from the reel data (make_reel_data.py ← script.json, facts.json): no text or number here.

export type FactView = {id: string; value?: number | null; unit?: string | null; as_of?: string | null; claim?: string; risk?: string; type?: string; missing?: boolean; source?: string; publisher?: string};
export type ReelLine = {id: string; speaker: string; text: string; tone: string; thought: boolean; keywords: string[]; facts: string[]; from: number; to: number};
export type ReelScene = {line: number; where: string; set: SetKind; who: string[]};
export type ReelBlock = {
  id: string; section: string; sectionTitle: string; context: string; where: string; set: SetKind; scenes: ReelScene[]; year: number | null;
  recon: boolean; hook: boolean; reconCard: string | null; captions: string[]; intent: string;
  who: {id: string; label: string; real: boolean; speaks: boolean}[];
  show: {text: string; facts: FactView[]}[]; sound: string[]; silence_s: number; sensitive: string[];
  palette: SectionPalette; from: number; to: number; lines: ReelLine[];
};

const BUBBLE_FONT = 'Shantell Sans';

// ---------- figures (values only from facts, PI1) ----------
// 06e: a value given to two decimals keeps them (1.25 billion), else one (215.9 billion)
const trim = (x: number) => (Math.abs(x * 100 - Math.round(x * 100)) < 1e-6 && Math.round(x * 100) % 10 !== 0 ? x.toFixed(2) : x.toFixed(1).replace(/\.0$/, ''));
export const formatFact = (f: FactView): string | null => {
  if (f.value === null || f.value === undefined) return null;
  const v = f.value;
  // a qualifier in the unit ('USD m (upper bound)') is kept after the figure
  const q = (f.unit ?? '').match(/\(([^)]+)\)/);
  if (q) {
    const base = formatFact({...f, unit: (f.unit ?? '').replace(q[0], '').trim()});
    return base && `${base} (${q[1]})`;
  }
  const u = (f.unit ?? '').trim();
  const money = (usd: number): string => (usd < 0 ? `−${money(-usd)}` : usd >= 1e12 ? `$${trim(usd / 1e12)} trillion` : usd >= 1e9 ? `$${trim(usd / 1e9)} billion` : usd >= 1e6 ? `$${trim(usd / 1e6)} million` : `$${usd.toLocaleString('en-US')}`);
  if (u === 'USD') return money(v);
  if (u === 'USD m') return money(v * 1e6);
  if (u === 'USD bn') return money(v * 1e9);
  if (u === 'USD tn') return money(v * 1e12);
  if (u === 'USD per share') return `$${trim(v)} a share`;
  if (u === '%') return `${trim(v)}%`;
  if (u === 'x' || u === 'times') return `×${trim(v)}`;
  return `${trim(v)}${u ? ' ' + u : ''}`;
};

// words of a line that are figures get the amber marker (D-54 (3)); keywords too
const FIGURE = /(\$[\d.,]+(?:\s(?:million|billion|trillion))?|\b\d+(?:\.\d+)?\s?%)/g;
export const Marked: React.FC<{text: string; keywords: string[]; accent: string}> = ({text, keywords, accent}) => {
  const marks = new Set<string>(keywords);
  (text.match(FIGURE) ?? []).forEach((m) => marks.add(m));
  if (!marks.size) return <>{text}</>;
  const rx = new RegExp(`(${[...marks].map((m) => m.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'g');
  return (
    <>
      {text.split(rx).map((part, i) =>
        marks.has(part) ? (
          <span key={i} style={{background: `linear-gradient(transparent 45%, ${accent} 45%, ${accent} 92%, transparent 92%)`, padding: '0 4px'}}>{part}</span>
        ) : (
          <React.Fragment key={i}>{part}</React.Fragment>
        ),
      )}
    </>
  );
};

// white, slightly deformed bubble shape (D-41, D-54 (3)), drawn in SVG behind HTML text
const blobRect = (x: number, y: number, w: number, h: number, seed: number) => {
  const pts: [number, number][] = [];
  const n = 28;
  for (let k = 0; k < n; k++) {
    const t = (k / n) * Math.PI * 2;
    const c = Math.cos(t);
    const s = Math.sin(t);
    const e = 0.32; // squarish superellipse
    const px = Math.sign(c) * Math.pow(Math.abs(c), e);
    const py = Math.sign(s) * Math.pow(Math.abs(s), e);
    pts.push([x + w / 2 + (w / 2) * px + (rand(seed + k) - 0.5) * 9, y + h / 2 + (h / 2) * py + (rand(seed + k + 50) - 0.5) * 7]);
  }
  return smoothClosed(pts);
};

// ---------- cast ----------
const years = (label: string): [number, number] | null => {
  const m = label.match(/(\d{4})\s*[–-]\s*(\d{2,4})/);
  if (m) {
    const a = +m[1];
    const b = m[2].length === 4 ? +m[2] : +(m[1].slice(0, 2) + m[2]);
    return [a, b];
  }
  const y = label.match(/(\d{4})/);
  return y ? [+y[1], +y[1]] : null;
};
const pickLook = (looks: Look[], year: number | null, section: string): Look => {
  const tagged = looks.find((l) => l.label.includes(`(${section})`));
  if (tagged) return tagged;
  let best = looks[0];
  let dist = 1e9;
  for (const l of looks) {
    const y = years(l.label);
    if (!y || year === null) continue;
    const d = year >= y[0] && year <= y[1] ? 0 : Math.min(Math.abs(year - y[0]), Math.abs(year - y[1]));
    if (d < dist) [best, dist] = [l, d];
  }
  return best;
};
const resolve = (id: string, b: ReelBlock) => {
  const c = CAST.find((x) => x.id === id);
  if (c) return {look: pickLook(c.looks.filter((l) => !l.label.includes('(S') || l.label.includes(`(${b.section})`)), b.year, b.section), bodyW: c.bodyW, head: c.head};
  const extras = EXTRAS.filter((l) => l.label.startsWith(id));
  if (!extras.length) return null;
  const look = id === 'CH12' && b.set !== 'diner' ? extras.find((l) => l.label.includes('school')) ?? extras[0] : extras[0];
  return {look, bodyW: 1, head: undefined};
};

// the bubble (660 × 230) sits above the speaker, its bottom 40 px or more above the tail's tip; with no room
// above the head (people on a stage), it goes beside the head, on the side with more room (side ±1)
const bubbleBox = (x: number, ground: number, scale: number) => {
  const head = ground - 560 * scale * 1.45;
  const top = Math.min(70, head - 230 - 40);
  if (top >= 110 - 40) return {bx: Math.min(Math.max(x - 330, 40), 1920 - 700), by: top, side: 0};
  const side = x < 960 ? 1 : -1;
  return {bx: side > 0 ? Math.min(x + 150, 1920 - 700) : Math.max(x - 150 - 660, 40), by: Math.max(120, head - 40), side};
};

const TONE: Record<string, {pose: Pose; brows: Brows; mouth: Mouth}> = {
  calm: {pose: 'idle', brows: 'neutral', mouth: 'smile'},
  tension: {pose: 'hips', brows: 'worried', mouth: 'frown'},
  reveal: {pose: 'point', brows: 'raised', mouth: 'o'},
  question: {pose: 'shrug', brows: 'raised', mouth: 'o'},
  irony: {pose: 'think', brows: 'skeptic', mouth: 'flat'},
  hook: {pose: 'idle', brows: 'raised', mouth: 'flat'},
};

// ---------- the frame ----------
export type FrameProps = {block: ReelBlock; line: ReelLine | null; t: number; option: LookOption; money: string; annotate: boolean; clock?: string};

// a block whose `where` names two places shows the place of the current line (make_reel_data.py > scenes_of)
const sceneOf = (b: ReelBlock, line: ReelLine | null): ReelBlock => {
  if (!b.scenes || b.scenes.length < 2) return b;
  const i = line ? b.lines.findIndex((l) => l.id === line.id) : b.lines.length - 1;
  const sc = [...b.scenes].reverse().find((x) => x.line <= Math.max(i, 0)) ?? b.scenes[0];
  return {...b, set: sc.set, where: sc.where, who: b.who.filter((w) => sc.who.includes(w.id))};
};

export const BlockFrame: React.FC<FrameProps> = ({block, line, t, option, money, annotate, clock}) => {
  const b = sceneOf(block, line);
  const s: Style = lookStyle(option, b.palette, money);
  const data = ['document', 'curve', 'figure', 'bars', 'flow', 'map'].includes(b.set);
  const silent = !line && b.silence_s > 0;
  const people = b.who.filter((w) => w.id !== 'CH14').map((w) => ({...w, r: resolve(w.id, b)})).filter((w) => w.r);
  const n = people.length;
  const scale = n <= 2 ? 0.62 : n === 3 ? 0.54 : 0.46;
  const span: [number, number] = b.set === 'lowtable' ? [560, 1360] : b.set === 'counter' ? [520, 1500] : data ? [260, 640] : b.set === 'workshop' ? [660, 1260] : [420, 1500];
  const xs = people.map((_, i) => (n === 1 ? (span[0] + span[1]) / 2 : span[0] + ((span[1] - span[0]) * i) / (n - 1)));
  // people stand on the stage unless the block is set below it (B06.03 'below the stage, by the speakers')
  const below = b.set === 'stage' && /below the stage/i.test(b.where);
  const ground = b.set === 'stage' && !below ? 730 : b.set === 'counter' ? 880 : FLOOR_Y + 20;
  const speakerIdx = line ? people.findIndex((p) => p.id === line.speaker) : -1;
  const tone = TONE[line?.tone ?? 'calm'] ?? TONE.calm;
  const narr = line && (line.speaker === 'NARRATOR' || speakerIdx < 0);
  const lamp = silent ? 0.55 : 1;

  // data panel content from `show` facts
  const numeric = b.show.flatMap((x) => x.facts).filter((f, i, all) => formatFact(f) !== null && all.findIndex((g) => g.id === f.id) === i);
  const curveItem = b.set === 'curve' ? b.show.find((x) => x.facts.filter((f) => formatFact(f)).length >= 2) : undefined;

  return (
    <StyleCtx.Provider value={s}>
      <div style={{position: 'absolute', inset: 0, background: s.wall}}>
        <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
          <SetLayer kind={b.set} lamp={lamp} below={below} />
          {b.set === 'hook' && <Veil amount={0.45} />}
          {data && !curveItem && b.set === 'document' && (
            <DocHighlight x={980} y={150} w={760} h={600} lines={9} highlight={[3, 4]} progress={1} source={b.show[0]?.text.slice(0, 60) ?? ''} />
          )}
          {curveItem && (
            <GrowthChart
              label={`${(curveItem.facts[0].claim ?? '').split(',')[0]} by fiscal year`}
              unit={{prefix: '$', suffix: ' bn', divisor: 1e9, decimals: 1}}
              points={curveItem.facts.filter((f) => formatFact(f)).map((f) => ({
                x: (f.claim?.match(/fiscal (\d{4})/) ?? [])[1] ? `FY${(f.claim!.match(/fiscal (\d{4})/) as RegExpMatchArray)[1].slice(2)}` : (f.as_of ?? '').slice(0, 4),
                y: {value: (f.unit === 'USD m' ? 1e6 : f.unit === 'USD bn' ? 1e9 : 1) * (f.value as number), fact: f.id},
              }))}
              counter={{value: (() => { const f = curveItem.facts.filter((x) => formatFact(x)).slice(-1)[0]; return (f.unit === 'USD m' ? 1e6 : f.unit === 'USD bn' ? 1e9 : 1) * (f.value as number); })(), fact: curveItem.facts.slice(-1)[0].id}}
              progress={1}
              box={{x: 620, y: 150, w: 1100, h: 640}}
              source={`Source: ${[...new Set(curveItem.facts.map((f) => [f.publisher, f.source].filter(Boolean).join(', ')))].join('; ')}`}
            />
          )}
          {people.map((p, i) => {
            const L = p.r!.look;
            const talking = i === speakerIdx;
            return (
              <Character key={p.id} id={`${b.id}-${p.id}`} x={xs[i]} ground={ground} scale={scale * (L.scale ?? 1)}
                pose={talking ? tone.pose : 'idle'} mouth={talking ? 'talk' : 'flat'}
                brows={talking ? tone.brows : 'neutral'} look={xs[i] < 960 ? 0.6 : -0.6} tilt={talking ? Math.sin(t * 0.15) * 2 : 0}
                bob={Math.sin(t * 0.1 + i) * 2} outfit={L.outfit} wardrobe={L.wardrobe} wardrobeShade={L.wardrobeShade} hair={L.hair}
                hairStyle={L.hairStyle} glasses={L.glasses} head={p.r!.head} bodyW={p.r!.bodyW} faceless={L.faceless} />
            );
          })}
          {silent && <Veil amount={0.25} />}
          {/* speech bubble shape (text in HTML below) */}
          {line && !narr && speakerIdx >= 0 && (() => {
            const {bx, by, side} = bubbleBox(xs[speakerIdx], ground, scale);
            const tx = xs[speakerIdx] + (side ? (side > 0 ? 70 : -70) : xs[speakerIdx] < 960 ? 40 : -40);
            const ty = ground - 560 * scale * 1.45 + (side ? 60 : 0);
            if (side)
              return (
                <g>
                  <path d={`M ${side > 0 ? bx + 10 : bx + 650} ${by + 90} L ${tx} ${ty} L ${side > 0 ? bx + 10 : bx + 650} ${by + 150} Z`} fill="#fff" stroke="#000" strokeWidth={7} strokeLinejoin="round" />
                  <path d={blobRect(bx, by, 660, 230, b.id.length * 7 + speakerIdx)} fill="#fff" stroke="#000" strokeWidth={7} />
                  <path d={`M ${side > 0 ? bx + 4 : bx + 656} ${by + 96} L ${side > 0 ? bx + 4 : bx + 656} ${by + 144}`} stroke="#fff" strokeWidth={14} />
                </g>
              );
            return (
              <g>
                <path d={`M ${bx + 300} ${by + 200} Q ${tx} ${(by + 200 + ty) / 2} ${tx} ${ty} Q ${tx + 30} ${(by + 200 + ty) / 2} ${bx + 380} ${by + 200} Z`} fill="#fff" stroke="#000" strokeWidth={7} strokeLinejoin="round" />
                <path d={blobRect(bx, by, 660, 230, b.id.length * 7 + speakerIdx)} fill="#fff" stroke="#000" strokeWidth={7} />
                <path d={`M ${bx + 306} ${by + 196} L ${bx + 374} ${by + 196}`} stroke="#fff" strokeWidth={14} />
              </g>
            );
          })()}
          {line && narr && <path d={blobRect(160, 944, 1600, 120, b.id.length * 3)} fill="#fff" stroke="#000" strokeWidth={6} />}
          {b.reconCard && <path d={handRect(36, 30, Math.min(80 + b.reconCard.length * 15.5, 1100), 66, 2, 7)} fill="#f6f0e2" stroke="#2b1a12" strokeWidth={4} />}
        </svg>

        {/* HTML text layers */}
        {line && !narr && speakerIdx >= 0 && (() => {
          const {bx, by} = bubbleBox(xs[speakerIdx], ground, scale);
          const long = line.text.length > 90;
          return (
            <div style={{position: 'absolute', left: bx + 40, top: by + 20, width: 580, height: 190, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center',
              fontFamily: BUBBLE_FONT, fontWeight: 700, fontSize: long ? 27 : 36, lineHeight: 1.22, color: '#000'}}>
              <div><Marked text={line.text} keywords={line.keywords} accent={money} /></div>
            </div>
          );
        })()}
        {line && narr && (
          <div style={{position: 'absolute', left: 210, top: 950, width: 1500, height: 108, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center',
            fontFamily: BUBBLE_FONT, fontWeight: 600, fontSize: line.text.length > 110 ? 28 : 34, lineHeight: 1.2, color: '#000'}}>
            <div><Marked text={line.text} keywords={line.keywords} accent={money} /></div>
          </div>
        )}
        {b.reconCard && (
          <div style={{position: 'absolute', left: 60, top: 40, fontFamily: s.titleFont, fontSize: 32, color: '#2b1a12', whiteSpace: 'nowrap'}}>{b.reconCard}</div>
        )}
        {/* name cards under real people (D-48): from the block's caption cards */}
        {people.map((p, i) => {
          const cap = b.captions.find((c) => c.startsWith(p.label)) ?? (p.real ? p.label : null);
          if (!cap) return null;
          return (
            <div key={p.id} style={{position: 'absolute', left: xs[i] - 170, top: ground + 6, width: 340, textAlign: 'center', fontFamily: s.titleFont, fontSize: 30,
              color: '#2b1a12', background: '#f6f0e2', border: '3px solid #2b1a12', borderRadius: 6, padding: '2px 6px', transform: `rotate(${(i % 2 ? 1 : -1) * 1.5}deg)`}}>{cap}</div>
          );
        })}
        {/* figures of data blocks (not the curve): each numeric fact as an amber counter */}
        {data && !curveItem && numeric.length > 0 && (
          <div style={{position: 'absolute', left: b.set === 'document' ? 560 : 720, top: b.set === 'document' ? 180 : 260, width: b.set === 'document' ? 400 : 1000, display: 'flex', flexWrap: 'wrap', gap: 18}}>
            {numeric.slice(0, 4).map((f) => (
              <div key={f.id} style={{background: s.panel, borderRadius: 10, padding: '10px 22px', border: `3px solid ${s.ink}`}}>
                <div style={{fontFamily: s.titleFont, fontSize: 64, color: s.accent, lineHeight: 1}}>{formatFact(f)}</div>
                <div style={{fontFamily: s.bodyFont, fontSize: 20, color: s.text, opacity: 0.8, maxWidth: 440}}>{f.claim?.slice(0, 70)} · {f.id}</div>
              </div>
            ))}
          </div>
        )}
        {b.set === 'hook' && (
          <div style={{position: 'absolute', left: 360, top: 330, width: 1200, textAlign: 'center', fontFamily: s.titleFont, fontSize: 54, color: '#f3ede4', lineHeight: 1.15}}>
            Crochet : scènes animées de l'entreprise derrière la voix
            <div style={{fontFamily: s.bodyFont, fontSize: 28, opacity: 0.8, marginTop: 14}}>image provisoire · construit à l'étape 08 (D-55)</div>
          </div>
        )}

        {annotate && <Annotations b={b} line={line} clock={clock} silent={silent} />}
      </div>
    </StyleCtx.Provider>
  );
};

// Reel-only notes for Franco (French): where we are, what the block will show, which facts are sensitive.
const Annotations: React.FC<{b: ReelBlock; line: ReelLine | null; clock?: string; silent: boolean}> = ({b, line, clock, silent}) => (
  <div style={{position: 'absolute', right: 24, top: 24, width: 520, fontFamily: 'Inter', fontSize: 19, color: '#fff', background: 'rgba(10,12,14,0.72)', borderRadius: 10, padding: '12px 16px', lineHeight: 1.35}}>
    <div style={{fontSize: 22, fontWeight: 700}}>{b.section} · {b.id} · {clock}</div>
    <div style={{opacity: 0.85}}>{b.sectionTitle} — {b.context}{b.recon ? ' · reconstitution' : ''}</div>
    {b.show.length > 0 && (
      <div style={{marginTop: 6}}>
        {b.show.slice(0, 3).map((x, i) => (
          <div key={i} style={{opacity: 0.8}}>▸ {x.text.slice(0, 80)}{x.facts.length ? ` [${x.facts.map((f) => f.id).join(', ')}]` : ''}</div>
        ))}
      </div>
    )}
    {b.sensitive.length > 0 && (
      <div style={{marginTop: 6, color: '#ffb3a8', fontWeight: 700}}>⚠ faits sensibles : {b.sensitive.join(', ')}</div>
    )}
    {line && line.facts.length > 0 && <div style={{marginTop: 4, opacity: 0.8}}>réplique {line.id} · {line.facts.join(', ')}</div>}
    {silent && <div style={{marginTop: 6, color: '#a8d8e0'}}>silence {b.silence_s} s · {b.sound.join(' · ')}</div>}
  </div>
);

export const shade = mix;
