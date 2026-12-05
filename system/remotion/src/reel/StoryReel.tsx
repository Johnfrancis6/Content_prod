import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, getStaticFiles} from 'remotion';
import {BlockFrame, ReelBlock, ReelLine} from './BlockFrame';
import {LookOption} from '../lib/look';
import reel from './reel_001-nvidia.json';

// Story reel v1 (stage 06, A3): one frame per block from script.json (via make_reel_data.py), the table read on
// the timeline when present (public/reel/table_read.mp3, git-ignored; scratch voices, never published).
export type ReelData = {video: string; scriptVersion: number; fps: number; look: LookOption; timing: string; total: number; moneyColour: string; blocks: ReelBlock[]};
export const REEL = reel as unknown as ReelData;

const mmss = (f: number, fps: number) => {
  const sec = Math.floor(f / fps);
  return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;
};

const currentLine = (b: ReelBlock, f: number): ReelLine | null => {
  let cur: ReelLine | null = null;
  for (const l of b.lines) if (f >= l.from) cur = l;
  // after the last line, during the block's silence (D-40), no text on screen
  if (cur && b.silence_s > 0 && cur === b.lines[b.lines.length - 1] && f > cur.to + 15) return null;
  return cur;
};

const BlockSeq: React.FC<{b: ReelBlock; option: LookOption; money: string; total: number; fps: number}> = ({b, option, money, total, fps}) => {
  const local = useCurrentFrame();
  const f = b.from + local;
  return (
    <AbsoluteFill>
      <BlockFrame block={b} line={currentLine(b, f)} t={f} option={option} money={money} annotate clock={`${mmss(f, fps)} / ${mmss(total, fps)}`} />
      <div style={{position: 'absolute', left: 0, bottom: 0, height: 8, width: `${(100 * f) / total}%`, background: money}} />
    </AbsoluteFill>
  );
};

export const StoryReel: React.FC<{option?: LookOption}> = ({option}) => {
  const opt = option ?? REEL.look;
  const audio = getStaticFiles().some((x) => x.name === 'reel/table_read.mp3');
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {REEL.blocks.map((b) => (
        <Sequence key={b.id} from={b.from} durationInFrames={Math.max(1, b.to - b.from)}>
          <BlockSeq b={b} option={opt} money={REEL.moneyColour} total={REEL.total} fps={REEL.fps} />
        </Sequence>
      ))}
      {audio && <Audio src={staticFile('reel/table_read.mp3')} />}
    </AbsoluteFill>
  );
};

// One still per block (the HTML board), at the middle of the block's first line (or of the block if silent)
export const ReelStill: React.FC<{block: string; option?: LookOption}> = ({block, option}) => {
  const b = REEL.blocks.find((x) => x.id === block)!;
  const l = b.lines[0] ?? null;
  const f = l ? Math.round((l.from + l.to) / 2) : Math.round((b.from + b.to) / 2);
  return (
    <AbsoluteFill>
      <BlockFrame block={b} line={l} t={f} option={option ?? REEL.look} money={REEL.moneyColour} annotate={false} />
    </AbsoluteFill>
  );
};

// All the board's stills in one render: frame i = the still of block i (render with --sequence)
export const ReelStills: React.FC<{option?: LookOption}> = ({option}) => {
  const i = useCurrentFrame();
  return <ReelStill block={REEL.blocks[Math.min(i, REEL.blocks.length - 1)].id} option={option} />;
};

// Franco's visual session (D-43): the same block and line under each look option
export const LookFrame: React.FC<{block: string; line: string; option: LookOption}> = ({block, line, option}) => {
  const b = REEL.blocks.find((x) => x.id === block)!;
  const l = b.lines.find((x) => x.id === line) ?? null;
  return (
    <AbsoluteFill>
      <BlockFrame block={b} line={l} t={l ? l.from : b.from} option={option} money={REEL.moneyColour} annotate={false} />
    </AbsoluteFill>
  );
};
