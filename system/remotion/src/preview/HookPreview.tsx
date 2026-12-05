import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {StyleCtx, STYLES} from '../lib/style';
import {Workshop} from '../components/Workshop';
import {HookReveal, HookSentence} from '../components/HookReveal';
import timeline from './hookTimeline.json';

// Preview for Franco (D-53): the 001-nvidia hook (script v4, B01.01) with the centre reveal and the digital noise.
// Scratch voice: Qwen3-TTS 1.7B cloning the narrator sample (never published). Audio files live in
// public/preview/ (git-ignored); hookTimeline.json is written by the session that made them.
type Line = {text: string; file: string; from: number; frames: number; accent?: string[]};
const lines = timeline.lines as Line[];
export const HOOK_PREVIEW_FRAMES: number = timeline.total;

const sentences: HookSentence[] = lines.map((l, i) => ({
  text: l.text, from: l.from, to: i + 1 < lines.length ? lines[i + 1].from : timeline.total, accent: l.accent,
}));

export const HookPreview: React.FC = () => (
  <StyleCtx.Provider value={STYLES.A}>
    <AbsoluteFill>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{filter: 'brightness(0.62) saturate(0.9)'}}>
        <Workshop lamp={0.8} lampX={1350} />
      </svg>
      <HookReveal sentences={sentences} />
      {lines.map((l, i) => (
        <Sequence key={l.file} from={l.from}>
          <Audio src={staticFile(`preview/${l.file}`)} />
          <Audio src={staticFile(`preview/noise_${i % 7}.wav`)} volume={0.9} />
        </Sequence>
      ))}
    </AbsoluteFill>
  </StyleCtx.Provider>
);
