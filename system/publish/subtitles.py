"""Build 07_publish/subtitles.srt from the locked voice (stage 10, A5).

Text = the exact line text in 04_audio/lines.json; timing = absolute line
start/end in 04_audio/blocks.json (the picture lock uses the same timeline).
One cue per line. A line longer than MAX_CUE characters is split at the
punctuation nearest its middle; the later part's start is estimated in
proportion to characters (marked 'estimated', no word timing exists).
Each cue is wrapped to at most 2 rows of MAX_ROW characters.

Picture offset: when 05_production/direction/meta.json has voice_offset_s (v3
picture: silent cold open before the voice), every cue is shifted by it.

Usage: python3 system/publish/subtitles.py videos/001-nvidia [--check]
--check prints PU3 (first cue of each line vs line start, +-0.2 s).
"""
import json, re, sys
from pathlib import Path

MAX_ROW = 42
MAX_CUE = 2 * MAX_ROW


def split_text(text):
    if len(text) <= MAX_CUE:
        return [text]
    mid = len(text) / 2
    cuts = [m.end() for m in re.finditer(r'[,;:.?!…]["”]?\s', text)
            if 0.3 * len(text) <= m.end() <= 0.7 * len(text)]
    if not cuts:
        cuts = [m.end() for m in re.finditer(r'\s', text)]
    cut = min(cuts, key=lambda c: abs(c - mid))
    return split_text(text[:cut].strip()) + split_text(text[cut:].strip())


def wrap(text):
    if len(text) <= MAX_ROW:
        return text
    if True:  # two balanced rows
        words, best = text.split(), None
        for i in range(1, len(text.split())):
            a, b = ' '.join(words[:i]), ' '.join(words[i:])
            score = max(len(a), len(b))
            if best is None or score < best[0]:
                best = (score, [a, b])
        rows = best[1]
    return '\n'.join(rows)


def ts(t):
    ms = int(round(t * 1000))
    h, ms = divmod(ms, 3600000); m, ms = divmod(ms, 60000); s, ms = divmod(ms, 1000)
    return f'{h:02d}:{m:02d}:{s:02d},{ms:03d}'


def build(video):
    lines = {l['id']: l for l in json.loads((video / '04_audio/lines.json').read_text())['lines']}
    meta = video / '05_production/direction/meta.json'
    off = json.loads(meta.read_text()).get('voice_offset_s', 0.0) if meta.exists() else 0.0
    cues = []
    for block in json.loads((video / '04_audio/blocks.json').read_text())['blocks']:
        for lt in block['lines']:
            text = lines[lt['id']]['text']
            parts = split_text(text)
            total = sum(len(p) for p in parts)
            t = lt['start'] + off
            dur = lt['end'] - lt['start']
            for i, p in enumerate(parts):
                end = lt['end'] + off if i == len(parts) - 1 else t + dur * len(p) / total
                cues.append({'line': lt['id'], 'part': i, 'start': t, 'end': end,
                             'text': wrap(p), 'estimated_start': i > 0})
                t = end
    return lines, cues


def main():
    video = Path(sys.argv[1])
    lines, cues = build(video)
    if '--check' in sys.argv:
        srt = (video / '07_publish/subtitles.srt').read_text()
        starts = re.findall(r'^(\d\d):(\d\d):(\d\d),(\d\d\d) -->', srt, re.M)
        starts = [int(h) * 3600 + int(m) * 60 + int(s) + int(ms) / 1000 for h, m, s, ms in starts]
        firsts = [(c, s) for c, s in zip(cues, starts) if c['part'] == 0]
        ok = sum(1 for c, s in firsts if abs(s - c['start']) <= 0.2)
        joined = {}
        for c in cues:
            joined.setdefault(c['line'], []).append(c['text'].replace('\n', ' '))
        same = sum(1 for k, v in joined.items() if ' '.join(v) == lines[k]['text'])
        print(json.dumps({'cues': len(starts), 'lines': len(firsts), 'pu3_within_0.2s': ok,
                          'pu3': round(100 * ok / len(firsts), 1), 'text_exact': same,
                          'split_lines': sum(1 for c in cues if c['part'] == 1),
                          'max_row': max(len(r) for c in cues for r in c['text'].split('\n'))}))
        return
    out = []
    for n, c in enumerate(cues, 1):
        out.append(f"{n}\n{ts(c['start'])} --> {ts(c['end'])}\n{c['text']}\n")
    (video / '07_publish/subtitles.srt').write_text('\n'.join(out), encoding='utf-8')
    print(f'{len(cues)} cues written')


if __name__ == '__main__':
    main()
