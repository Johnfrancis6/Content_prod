import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {StyleCtx, STYLES} from '../lib/style';
import {Workshop} from '../components/Workshop';
import {HookReveal, HookSentence, OPEN_FRAMES} from '../components/HookReveal';
import t160 from './hookTimeline_160.json';
import t150 from './hookTimeline_150.json';

// Preview for Franco (D-53, D-54): the 001-nvidia hook (script v4, B01.01), each sentence in a white bubble that
// unrolls from the centre, words written as the voice says them, one digital grain per word.
// Scratch voice: Qwen3-TTS 1.7B cloning the narrator sample, slowed to two candidate rates (never published).
// Audio lives in public/preview/ (git-ignored); the timelines are written by make_hook_timeline.py.
type Line = {text: string; file: string; from: number; frames: number; accent?: string[]; words: {w: string; at: number}[]};
type Timeline = {total: number; lines: Line[]};

const Preview: React.FC<{tl: Timeline}> = ({tl}) => {
  const sentences: HookSentence[] = tl.lines.map((l, i) => ({
    text: l.text, from: l.from, words: l.words, accent: l.accent,
    to: i + 1 < tl.lines.length ? tl.lines[i + 1].from - OPEN_FRAMES : tl.total,
  }));
  return (
    <StyleCtx.Provider value={STYLES.A}>
      <AbsoluteFill>
        <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{filter: 'brightness(0.62) saturate(0.9)'}}>
          <Workshop lamp={0.8} lampX={1350} />
        </svg>
        <HookReveal sentences={sentences} />
        {tl.lines.map((l, i) => (
          <React.Fragment key={l.file}>
            <Sequence from={l.from - OPEN_FRAMES}><Audio src={staticFile('preview/open.wav')} volume={0.8} /></Sequence>
            <Sequence from={l.from}><Audio src={staticFile(`preview/${l.file}`)} /></Sequence>
            {l.words.map((w, k) => (
              <Sequence key={k} from={l.from + w.at} durationInFrames={4}>
                <Audio src={staticFile(`preview/grain_${(i * 3 + k) % 8}.wav`)} volume={0.9} />
              </Sequence>
            ))}
          </React.Fragment>
        ))}
      </AbsoluteFill>
    </StyleCtx.Provider>
  );
};

export const HOOK_160_FRAMES: number = t160.total;
export const HOOK_150_FRAMES: number = t150.total;
export const HookPreview160: React.FC = () => <Preview tl={t160 as Timeline} />;
export const HookPreview150: React.FC = () => <Preview tl={t150 as Timeline} />;
