// 002-anthropic, animation test (Franco, 2026-12-13): the same 40 s scene B12.03 "The loss" in three versions.
// V1 = the current animatic (story reel v4, cut with ffmpeg; not in this file).
// V3 = pure motion design: documents, a bar, diagrams, type; no characters (this file, variant 'motion').
// V2 = generated backgrounds + our characters + camera (this file, variant 'decor'; backgrounds only after Franco's OK on their descriptions).
// Voice: the locked block audio B12.03.wav (v15, git-ignored in public/test002/); line times from 04_audio/blocks.json.
// Figures from facts.json: F027 net loss, F145 fair-value charge, F031 operating cash flow. No counting animation
// (a counter shows values that are not facts; same reason as N0151).
import React from 'react';
import {AbsoluteFill, Audio, Img, staticFile, useCurrentFrame, getStaticFiles} from 'remotion';
import {handRect, smoothOpen} from '../../lib/geom';
import factsJson from '../../../../../videos/002-anthropic/01_research/facts.json';
import blocksJson from '../../../../../videos/002-anthropic/04_audio/blocks.json';

const FPS = 30;
const W = 1920;
const H = 1080;
const blk = (blocksJson as any).blocks.find((b: any) => b.id === 'B12.03');
const T0 = blk.start as number;
const LN: Record<string, [number, number]> = Object.fromEntries(blk.lines.map((l: any) => [l.id.slice(-2), [l.start - T0, l.end - T0]]));
const KW = (blk.keywords as any[]).map((k) => k.t - T0); // [$104.0bn, $94.3bn]
export const LOSS_TEST_FRAMES = Math.ceil((blk.end - T0 + 1.2) * FPS);

const fact = (id: string) => (factsJson as any).facts.find((x: any) => x.id === id);
const LOSS = Math.abs(fact('F027').value) / 1000; // 104.039 → 104.0
const CHARGE = fact('F145').value / 1e9; // 94.3
const CASH = fact('F031').value as number; // 6.6
const bn = (v: number) => `$${v.toFixed(1)} billion`;

const INK = '#2b1a12';
const PAPER = '#f6f0e2';
const DESK = '#3a3430';
const FIG = '#3f6dff';
const RED = '#b8413f';
const GREEN = '#2f7d4f';

const clamp = (v: number) => Math.max(0, Math.min(1, v));
const eo = (t: number, k = 3) => 1 - Math.pow(1 - clamp(t), k);
const io = (t: number) => {
  const u = clamp(t);
  return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
};
const at = (t: number, a: number, d = 0.4) => clamp((t - a) / d);

// ---------- pieces ----------
const Hand: React.FC<{x: number; y: number; t: string; size?: number; c?: string; k?: number; rot?: number; font?: string}> = ({x, y, t, size = 54, c = INK, k = 1, rot = 0, font = 'Caveat Brush'}) => (
  <div style={{position: 'absolute', left: x, top: y, fontFamily: font, fontSize: size, color: c, whiteSpace: 'nowrap', transform: `rotate(${rot}deg) translateY(${(1 - eo(k)) * 24}px)`, opacity: eo(k)}}>{t}</div>
);
const Stamp: React.FC<{x: number; y: number; t: string; c: string; k: number; size?: number; rot?: number}> = ({x, y, t, c, k, size = 120, rot = -6}) => {
  const s = k <= 0 ? 0 : 1 + 0.35 * (1 - eo(k, 4));
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) rotate(${rot}deg) scale(${s})`, opacity: clamp(k * 3),
      fontFamily: 'Shantell Sans', fontWeight: 800, fontSize: size, color: c, whiteSpace: 'nowrap', textShadow: `0 4px 0 rgba(0,0,0,0.12)`}}>{t}</div>
  );
};
const Flag: React.FC<{t: string}> = ({t}) => (
  <div style={{position: 'absolute', left: 36, top: 30, padding: '10px 26px', background: PAPER, border: `4px solid ${INK}`, borderRadius: 4, fontFamily: 'Caveat Brush', fontSize: 32, color: INK}}>{t}</div>
);

// the income statement, drawn as a page (no logo; row labels as in the filing's statement of operations)
const Statement: React.FC<{t: number}> = ({t}) => {
  const rows: [string, string][] = [['Revenue', ''], ['Cost of revenue', ''], ['Research and development', ''], ['Sales, general and admin.', ''], ['Operating income (loss)', ''],
    ['Change in fair value of notes, derivatives and SAFEs', ''], ['Other income (expense), net', ''], ['Net loss', `(${bn(LOSS)})`]];
  const hl = at(t, KW[0] - 0.25, 0.35);
  return (
    <div style={{position: 'absolute', left: 360, top: 150, width: 1200, height: 1100, background: PAPER, boxShadow: '0 30px 80px rgba(0,0,0,0.55)', borderRadius: 4, padding: '60px 80px', boxSizing: 'border-box'}}>
      <div style={{fontFamily: 'Inter', fontWeight: 700, fontSize: 30, color: INK}}>CONSOLIDATED STATEMENT OF OPERATIONS</div>
      <div style={{fontFamily: 'Inter', fontSize: 24, color: '#6b5a4a', marginTop: 8}}>Nine months ended September 30, 2026 · prospectus</div>
      <div style={{height: 3, background: INK, margin: '26px 0 16px'}} />
      {rows.map(([l, v], i) => {
        const last = i === rows.length - 1;
        return (
          <div key={l} style={{position: 'relative', display: 'flex', justifyContent: 'space-between', padding: '16px 12px', borderBottom: '2px dotted #c9bfa9', fontFamily: 'Inter', fontSize: 30, fontWeight: last ? 800 : 400, color: last ? INK : '#8a7d6c'}}>
            {last && <div style={{position: 'absolute', left: 0, top: 4, bottom: 4, width: `${100 * eo(hl)}%`, background: '#ffe066', opacity: 0.75, borderRadius: 3}} />}
            <span style={{position: 'relative'}}>{l}</span>
            <span style={{position: 'relative', color: last ? FIG : '#b7ab98', fontFamily: last ? 'Shantell Sans' : 'Inter', fontSize: last ? 40 : 30, opacity: last ? eo(at(t, KW[0], 0.2)) : 1}}>{last ? v : '▬▬▬'}</span>
          </div>
        );
      })}
      <div style={{fontFamily: 'Inter', fontSize: 20, color: '#8a7d6c', marginTop: 24, opacity: t < LN['02'][0] ? 1 : 0}}>Figures simplified for the video; source: Anthropic's prospectus.</div>
    </div>
  );
};

// the 104.0 bar that splits into the 94.3 paper charge and the rest
const LossBar: React.FC<{t: number; split: number; ghost: number}> = ({t, split, ghost}) => {
  const x = 420;
  const y = 320;
  const w = 1080;
  const h = 200;
  const wCharge = (w * CHARGE) / LOSS;
  const grow = eo(at(t, 0, 0.7));
  const gap = 40 * eo(split);
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: W, height: H}}>
      <div style={{position: 'absolute', left: x, top: y - 70, fontFamily: 'Kalam', fontWeight: 700, fontSize: 40, color: PAPER}}>net loss, nine months</div>
      {/* the charge part */}
      <div style={{position: 'absolute', left: x, top: y, width: wCharge * grow, height: h, borderRadius: 6, border: `5px solid ${INK}`, boxSizing: 'border-box',
        background: ghost > 0 ? `repeating-linear-gradient(45deg, ${PAPER} 0 18px, #dfd5c0 18px 36px)` : RED, opacity: 1 - 0.25 * ghost}} />
      {/* the rest */}
      <div style={{position: 'absolute', left: x + wCharge * grow + gap, top: y, width: (w - wCharge) * grow, height: h, borderRadius: 6, border: `5px solid ${INK}`, boxSizing: 'border-box', background: RED}} />
      <div style={{position: 'absolute', left: x + w + gap + 30, top: y + 50, fontFamily: 'Shantell Sans', fontWeight: 800, fontSize: 64, color: FIG, opacity: 1 - split}}>{bn(LOSS)}</div>
      {split > 0 && (
        <div style={{position: 'absolute', left: x, top: y + h + 30, width: wCharge, textAlign: 'center', opacity: eo(split)}}>
          <div style={{fontFamily: 'Shantell Sans', fontWeight: 800, fontSize: 72, color: FIG}}>{bn(CHARGE)}</div>
          <div style={{fontFamily: 'Kalam', fontWeight: 700, fontSize: 42, color: PAPER}}>an accounting charge · on paper</div>
        </div>
      )}
    </div>
  );
};

// loan → shares callback (convertible notes, SAFEs: the instruments of F145)
const Callback: React.FC<{t: number; t0: number}> = ({t, t0}) => {
  const k1 = at(t, t0, 0.5);
  const k2 = at(t, t0 + 1.4, 0.6);
  const k3 = at(t, t0 + 3.0, 0.5);
  const Doc: React.FC<{x: number; t1: string; t2: string; k: number; c: string}> = ({x, t1, t2, k, c}) => (
    <div style={{position: 'absolute', left: x, top: 330, width: 420, height: 300, background: PAPER, border: `5px solid ${INK}`, borderRadius: 6, transform: `scale(${0.8 + 0.2 * eo(k)}) rotate(${(1 - eo(k)) * -6}deg)`, opacity: eo(k), padding: 30, boxSizing: 'border-box'}}>
      <div style={{fontFamily: 'Caveat Brush', fontSize: 64, color: c}}>{t1}</div>
      <div style={{fontFamily: 'Kalam', fontSize: 34, color: INK, marginTop: 10}}>{t2}</div>
      {[0, 1, 2].map((i) => <div key={i} style={{height: 6, background: '#d8cdb6', marginTop: 22, width: `${90 - i * 18}%`}} />)}
    </div>
  );
  return (
    <>
      <Hand x={560} y={150} t="Remember?" size={92} c={PAPER} k={k1} rot={-3} />
      <Doc x={330} t1="LOAN" t2="convertible note" k={k1} c={RED} />
      <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
        <path d={smoothOpen([[790, 480], [960, 420], [1130, 480]], 0, 3)} stroke={PAPER} strokeWidth={10} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - eo(k2)} />
        {k2 > 0.9 && <path d="M 1130 480 l -40 -8 M 1130 480 l -18 -36" stroke={PAPER} strokeWidth={10} strokeLinecap="round" />}
      </svg>
      <Doc x={1170} t1="SHARES" t2="later, instead of cash" k={k2} c={FIG} />
      <Hand x={420} y={700} t="notes · SAFEs · not only Amazon's" size={58} c="#ffd9a0" k={k3} font="Kalam" />
    </>
  );
};

// value rises → the notes are marked up → a loss on paper; no cash out
const MarkUp: React.FC<{t: number; t0: number}> = ({t, t0}) => {
  const d = eo(at(t, t0, 2.2), 2);
  const pts: [number, number][] = Array.from({length: 9}).map((_, i) => [260 + i * 110, 820 - Math.pow(i / 8, 1.8) * 500]);
  const notesH = 70 + 330 * d;
  const cash = at(t, t0 + 5.4, 0.4);
  return (
    <>
      <Hand x={250} y={170} t="company value" size={48} c="#ffd9a0" k={at(t, t0, 0.4)} font="Kalam" />
      <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
        <path d={`M 240 840 L 1260 840 M 240 840 L 240 240`} stroke={PAPER} strokeWidth={5} opacity={0.6} />
        <path d={smoothOpen(pts, 0, 1)} stroke="#ffd9a0" strokeWidth={12} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - d} />
      </svg>
      {/* the notes: a paper stack that grows with the value */}
      <div style={{position: 'absolute', left: 1400, top: 840 - notesH, width: 260, height: notesH, border: `5px solid ${INK}`, borderRadius: 6, boxSizing: 'border-box', background: `repeating-linear-gradient(0deg, ${PAPER} 0 16px, #dfd5c0 16px 20px)`}} />
      <Hand x={1380} y={860} t="the notes" size={46} c={PAPER} k={at(t, t0, 0.4)} font="Kalam" />
      <Hand x={1300} y={860 - notesH - 90} t="marked up = a loss, on paper" size={46} c="#ffd9a0" k={at(t, t0 + 3.3, 0.4)} font="Kalam" />
      <Stamp x={760} y={560} t="NO CASH OUT" c={RED} k={cash} size={110} rot={-8} />
    </>
  );
};

const Seesaw: React.FC<{t: number; t0: number}> = ({t, t0}) => (
  <>
    <Stamp x={W / 2} y={420} t="worth more ↑" c="#ffd9a0" k={at(t, t0, 0.3)} size={130} rot={-3} />
    <Stamp x={W / 2} y={640} t="loss bigger ↑" c={RED} k={at(t, t0 + 1.2, 0.3)} size={130} rot={3} />
  </>
);

const Cash: React.FC<{t: number; t0: number; t1: number}> = ({t, t0, t1}) => {
  const k = at(t, t0 + 0.6, 0.5);
  return (
    <>
      <Hand x={600} y={170} t="and the cash?" size={86} c={PAPER} k={at(t, t0, 0.3)} rot={-2} />
      <div style={{position: 'absolute', left: 520, top: 340, width: 880, height: 330, background: PAPER, border: `5px solid ${INK}`, borderRadius: 8, padding: 40, boxSizing: 'border-box', transform: `scale(${0.85 + 0.15 * eo(k)})`, opacity: eo(k)}}>
        <div style={{fontFamily: 'Kalam', fontWeight: 700, fontSize: 44, color: INK}}>operating cash flow, nine months</div>
        <div style={{fontFamily: 'Shantell Sans', fontWeight: 800, fontSize: 96, color: FIG, marginTop: 20, whiteSpace: 'nowrap'}}>+${CASH.toFixed(1)} billion <span style={{color: GREEN}}>▲</span></div>
      </div>
      <Stamp x={W / 2} y={830} t="FOR NOW." c="#ffd9a0" k={at(t, t1, 0.3)} size={120} rot={-4} />
    </>
  );
};

// ---------- V3: pure motion design ----------
const Motion: React.FC<{t: number}> = ({t}) => {
  const L = (n: string) => LN[n];
  // shots (cut on line starts): A statement, B margin notes, C bar split, D callback, E mark-up, F seesaw, G cash
  const shot = t < L('04')[0] - 0.35 ? (t < L('02')[0] - 0.1 ? 'A' : 'B') : t < L('05')[0] - 0.1 ? 'C' : t < L('06')[0] - 0.1 ? 'D' : t < L('07')[0] - 0.1 ? 'E' : t < L('08')[0] - 0.1 ? 'F' : 'G';
  // camera: slow push on A/B, toward the net-loss row
  const push = shot === 'A' || shot === 'B' ? 1 + 0.18 * io(clamp(t / L('03')[1])) : 1.03 + 0.01 * Math.sin(t * 0.6);
  const origin = shot === 'A' || shot === 'B' ? '50% 62%' : '50% 50%';
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse at 45% 35%, #4b423b 0%, ${DESK} 55%, #221e1b 100%)`}}>
      <AbsoluteFill style={{transform: `scale(${push})`, transformOrigin: origin}}>
        {(shot === 'A' || shot === 'B') && <Statement t={t} />}
        {shot === 'B' && (
          <>
            <Hand x={430} y={880} t="Hold on. They lost that much?" size={56} c={RED} k={at(t, L('02')[0], 0.3)} rot={-4} />
            <Hand x={1060} y={940} t="In a few months?" size={56} c={RED} k={at(t, L('02')[0] + 1.3, 0.3)} rot={-4} />
            <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
              <path d={smoothOpen([[1150, 1010], [1250, 1050], [1350, 1000]], 0, 2)} stroke={FIG} strokeWidth={9} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - eo(at(t, L('03')[0], 0.5))} />
            </svg>
            <Hand x={1370} y={960} t="read the note under it" size={46} c={FIG} k={at(t, L('03')[0], 0.3)} rot={3} />
          </>
        )}
        {shot === 'C' && <LossBar t={t - L('04')[0] + 0.7} split={eo(at(t, KW[1] - 0.2, 0.5))} ghost={eo(at(t, KW[1], 0.4))} />}
        {shot === 'D' && <Callback t={t} t0={L('05')[0]} />}
        {shot === 'E' && <MarkUp t={t} t0={L('06')[0]} />}
        {shot === 'F' && <Seesaw t={t} t0={L('07')[0]} />}
        {shot === 'G' && <Cash t={t} t0={L('08')[0]} t1={L('09')[1] - 0.9} />}
      </AbsoluteFill>
      <Flag t="Simplified from the prospectus" />
    </AbsoluteFill>
  );
};

export const LossTest: React.FC<{variant: 'motion' | 'decor'}> = ({variant}) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const has = getStaticFiles().some((x) => x.name === 'test002/B12.03.wav');
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {variant === 'motion' ? <Motion t={t} /> : null}
      {has && <Audio src={staticFile('test002/B12.03.wav')} />}
    </AbsoluteFill>
  );
};
